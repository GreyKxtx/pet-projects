import asyncio
import logging
import requests
from fastapi import APIRouter, HTTPException
from uuid import uuid4
from dotenv import load_dotenv
import os

from app.models.models import ParseRequest, StopParserRequest
from app.services.session_service import create_session, update_session_status
from app.services.websocket_service import sio, logger, extension_ready_map
from app.db.database import sellers_collection  # <-- нужно, чтобы искать продавца

load_dotenv()
PARSER_SERVICE_URL = os.getenv("PARSER_SERVICE_URL")
WAIT_FOR_EXTENSION_READY = 10

router = APIRouter()

@router.post("/parse")
async def parse_data(request: ParseRequest):
    """
    1) Генерируем session_id,
    2) Смотрим в базе, есть ли doc sellerLink=link -> берём currentPage/productIndex,
       иначе начинаем с page=1, index=0
    3) POST /start на parser-service (запускаем Chrome),
    4) Ждём extension_ready (до 10с),
    5) Отправляем 'start_parsing' в расширение, указывая currentPage/productIndex.
    """
    link = request.link
    if not link:
        raise HTTPException(status_code=400, detail="Link is missing")

    session_id = str(uuid4())
    create_session(session_id, link)
    logger.info(f"[parse_data] session_id={session_id}, link={link}")

    # === 1) Ищем, есть ли уже продавец в БД => если есть, берём currentPage/productIndex
    current_page, product_index = find_start_point_for_link(link)

    # === 2) вызываем parser-service /start -> Chrome
    try:
        logger.info(f"[parse_data] calling {PARSER_SERVICE_URL}/start => session_id={session_id}")
        resp = requests.post(
            f"{PARSER_SERVICE_URL}/start",
            json={"session_id": session_id, "link": link},
            timeout=10
        )
        logger.info(f"[parse_data] /start => status_code={resp.status_code}")
        resp.raise_for_status()
    except requests.RequestException as e:
        logger.error(f"[parse_data] Failed to start parser-service => {e}", exc_info=True)
        update_session_status(session_id, "Error")
        raise HTTPException(status_code=500, detail=f"Failed to start parser-service: {e}")

    logger.info(f"[parse_data] Chrome started. Waiting extension_ready (max {WAIT_FOR_EXTENSION_READY}s)")

    # === 3) Ждём extension_ready
    waited = 0
    while waited < WAIT_FOR_EXTENSION_READY:
        if extension_ready_map.get(session_id) is True:
            logger.info(f"[parse_data] extension_ready detected => session_id={session_id}")
            break
        await asyncio.sleep(1)
        waited += 1

    if not extension_ready_map.get(session_id):
        logger.warning("[parse_data] extension_ready NOT received in time => proceed anyway...")

    # === 4) Отправляем 'start_parsing' расширению + передаём currentPage/productIndex
    try:
        logger.info(f"[parse_data] Emitting 'start_parsing' => sid={session_id}, link={link}, page={current_page}, idx={product_index}")
        await sio.emit("start_parsing", {
            "session_id": session_id,
            "link": link,
            "currentPage": current_page,
            "productIndex": product_index
        })
        logger.info(f"[parse_data] 'start_parsing' emitted => session_id={session_id}")
    except Exception as e:
        logger.error(f"[parse_data] Error emitting 'start_parsing': {e}", exc_info=True)
        update_session_status(session_id, "Error")

    return {
        "status": "In Progress",
        "session_id": session_id,
        "current_page": current_page,
        "product_index": product_index
    }


@router.post("/stop-parser")
def stop_parser(request: StopParserRequest):
    """
    Вызываем parser-service /stop — останавливаем Chrome по session_id.
    """
    sess_id = request.session_id
    if not sess_id:
        raise HTTPException(status_code=400, detail="session_id is required")

    logger.info(f"[stop_parser] stopping parser => session_id={sess_id}")

    try:
        resp = requests.post(
            f"{PARSER_SERVICE_URL}/stop",
            json={"session_id": sess_id},
            timeout=10
        )
        logger.info(f"[stop_parser] /stop => status_code={resp.status_code}")
        resp.raise_for_status()
    except requests.RequestException as e:
        logger.error(f"[stop_parser] Failed => {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Failed to stop parser: {e}")

    return {"status": "Parser stopped"}


def find_start_point_for_link(link: str):
    """
    Ищем в sellers_collection документ с sellerLink=link (учитывая нормализацию, если надо).
    Если нашли, берём currentPage/productIndex и возвращаем.
    Если нет, возвращаем (1,0).
    """
    from app.db.database import sellers_collection

    # Если у вас есть нормализация:
    # normalized = normalize_seller_link(link)
    # doc = sellers_collection.find_one({"sellerLink": normalized})

    doc = sellers_collection.find_one({"sellerLink": link})
    if doc:
        # Если есть поля 'currentPage'/'productIndex'
        cp = doc.get("currentPage", 1)
        px = doc.get("productIndex", 0)
        logger.info(f"[find_start_point_for_link] Found doc => page={cp}, idx={px}")
        return cp, px
    else:
        logger.info("[find_start_point_for_link] No existing doc => start page=1, idx=0")
        return 1, 0
