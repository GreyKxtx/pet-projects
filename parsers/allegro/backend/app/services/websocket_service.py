import random
import string
import logging
import socketio
from datetime import datetime

from app.services.session_service import get_session, log_final_session_state
from app.db.database import (
    insert_product, insert_seller, update_category,
    insert_log, update_seller_stats
)

logger = logging.getLogger(__name__)
# Чтобы debug-логгирование выводилось, нужен уровень DEBUG
logging.basicConfig(level=logging.DEBUG)

sio = socketio.AsyncServer(
    async_mode='asgi',
    cors_allowed_origins='*'
)

sid_session_map = {}
extension_ready_map = {}

@sio.event
async def connect(sid, environ):
    origin = environ.get('HTTP_ORIGIN')
    logger.info(f"[connect] sid={sid}, origin={origin}")

@sio.event
async def disconnect(sid):
    logger.info(f"[disconnect] sid={sid}")
    session_id = sid_session_map.pop(sid, None)
    if session_id:
        log_final_session_state(session_id, "Disconnected")
        extension_ready_map.pop(session_id, None)

@sio.event
async def register(sid, data):
    session_id = data.get('session_id')
    if not session_id:
        return await _error_emit(sid, "session_id is required")
    session = get_session(session_id)
    if not session:
        logger.warning(f"[register] session_id={session_id} not found in DB.")
        return await _error_emit(sid, "Invalid session_id")

    sid_session_map[sid] = session_id
    log_final_session_state(session_id, "In Progress", "System")

    await sio.emit('registered', {'message': 'Registered successfully'}, room=sid)
    logger.info(f"[register] sid={sid}, session_id={session_id}")

@sio.event
async def extension_ready(sid, data):
    session_id = data.get('session_id')
    if not session_id:
        return await _error_emit(sid, "session_id is required")

    saved_session_id = sid_session_map.get(sid)
    if saved_session_id != session_id:
        logger.warning(f"[extension_ready] mismatched sid={sid}, got={session_id}, expected={saved_session_id}")
        return await _error_emit(sid, "Mismatched session_id")

    extension_ready_map[session_id] = True
    logger.info(f"[extension_ready] session={session_id} => ready")

@sio.event
async def start_parsing(sid, data):
    session_id = sid_session_map.get(sid)
    if not session_id:
        return await _error_emit(sid, "Session not registered")
    link = data.get('link')
    logger.info(f"[start_parsing] session={session_id}, link={link}")
    # При необходимости запускаем бизнес-логику...

@sio.event
async def send_data(sid, data):
    """Основной обработчик данных, которые присылает расширение (seller, product, log...)."""
    session_id = sid_session_map.get(sid)
    if not session_id:
        return await _error_emit(sid, "Session not registered")

    data_type = data.get('dataType')
    # Логируем тип и полный объект (DEBUG)
    logger.info(f"[send_data] session={session_id}, dataType={data_type}")
    logger.debug(f"[send_data] full data => {data}")

    if not isinstance(data, dict):
        logger.warning("[send_data] invalid data format")
        log_final_session_state(session_id, "Error", "System")
        return await _error_emit(sid, "Invalid data format")

    if not data_type:
        logger.warning("[send_data] no dataType provided")
        log_final_session_state(session_id, "Error", "System")
        return await _error_emit(sid, "dataType is required")

    if data_type == 'status_update':
        _handle_status_update(session_id, data)

    elif data_type == 'parsing_completed':
        log_final_session_state(session_id, 'Completed', "System")

    elif data_type == 'seller':
        handleSellerData(session_id, data)

    elif data_type == 'product':
        handleProductData(session_id, data)

    elif data_type == 'log':
        _handle_log(session_id, data)

    elif data_type == 'parsing_stopped':
        log_final_session_state(session_id, "Stopped", "System")

    else:
        logger.warning(f"[send_data] unknown dataType={data_type}")
        log_final_session_state(session_id, "Error", "System")
        await _error_emit(sid, "Unknown dataType")

# =============== HANDLERS ===============

def handleSellerData(session_id, data):
    """
    Обрабатываем dataType='seller'.
    Если 'products' не пришло, считаем, что это пустой массив (0 товаров).
    Но при сохранении в БД 'products' вообще не храним.
    """
    logger.info(f"[seller] session={session_id}")
    logger.debug(f"[seller] raw => {data}")

    # 'sellerName' и 'sellerLink' — обязательные
    required_fields = ['sellerName', 'sellerLink']
    missing = [f for f in required_fields if f not in data]
    if missing:
        logger.warning(f"[seller] missing fields={missing}")
        log_final_session_state(session_id, "Error", "System")
        return

    # Если 'products' нет, считаем, что это []
    # но не будем сохранять products в БД.
    if 'products' not in data:
        logger.debug("[seller] no 'products' => set to empty list")
        data['products'] = []

    try:
        # Считаем кол-во товаров для log_final_session_state
        product_count = len(data['products'])

        # Удаляем 'products' из data, чтобы не уходило в upsert
        data.pop('products', None)

        # Сохраняем/обновляем продавца
        upsert_seller_in_db(data)

        log_final_session_state(
            session_id=session_id,
            status="In Progress",
            responsible="System",
            increment_elements=True,
            increment_count=product_count
        )
    except Exception as exc:
        logger.error(f"[seller] error => {exc}")
        log_final_session_state(session_id, "Error", "System")


def handleProductData(session_id, data):
    """Обработка dataType='product' — логируем и сохраняем товар в БД."""


    logger.info(f"[product] session={session_id}")
    logger.debug(f"[product] raw => {data}")

    req = ['title', 'category', 'productLink']
    miss = [f for f in req if f not in data]
    if miss:
        logger.warning(f"[product] missing fields={miss}")
        log_final_session_state(session_id, "Error", "System")
        return

    try:
        shipping = data.get('shippingPriceNaAdres', 0.0)
        seller_link = data.get('sellerLink', '')

        pd = data.copy()


        pd.setdefault('SKU', _make_sku())
        pd['shipping_price_na_adres'] = shipping
        pd['created_at'] = datetime.now()
        pd['Status'] = False

        upsert_product_in_db(pd)

        log_final_session_state(
            session_id, "In Progress", "System",
            increment_elements=True,
            increment_count=1
        )

        update_category(pd['category'])

        if seller_link and seller_link != 'Seller link not found':
            try:
                update_seller_stats(seller_link)
            except Exception as ex:
                logger.error(f"[product] update_seller_stats => {ex}")

    except Exception as e:
        logger.error(f"[product] error => {e}")
        log_final_session_state(session_id, "Error", "System")

# =============== UPSERT FUNCS ===============

def upsert_seller_in_db(seller_data):
    """
    Здесь убираем unwanted-поля:
    - created_at / updated_at (если генерировались)
    - last_parsed_index / last_parsed_page (если приходят с расширения)
    - products (уже убрали в handleSellerData, но на всякий случай можно тоже выпилить)
    """
    from app.db.database import sellers_collection

    # Удаляем поля, которые не хотим хранить
    unwanted_fields = [
        'products', 'created_at', 'updated_at',
        'last_parsed_index', 'last_parsed_page'
    ]
    for f in unwanted_fields:
        seller_data.pop(f, None)

    logger.debug(f"[upsert_seller_in_db] after removing unwanted => {seller_data}")

    # Нормализуем ссылку
    slink = normalize_seller_link(seller_data["sellerLink"])
    seller_data["sellerLink"] = slink

    existing = sellers_collection.find_one({"sellerLink": slink})
    if existing:
        # Обновляем только нужные поля
        sellers_collection.update_one(
            {"_id": existing["_id"]},
            {
                "$set": {
                    # Перечисляем, какие поля мы хотим сохранять
                    "sellerName": seller_data.get("sellerName", ""),
                    "sellerType": seller_data.get("sellerType", "Unknown"),
                    "currentPage": seller_data.get("currentPage", 1),
                    "productIndex": seller_data.get("productIndex", 0),
                    "totalPages": seller_data.get("totalPages", 1)
                    # Нет created_at, updated_at и т.д. — чтобы не хранились
                }
            }
        )
        logger.debug(f"[upsert_seller_in_db] updated => link={slink}")
        return existing["_id"]
    else:
        # Создаём новый документ
        doc_to_insert = {
            "session_id": seller_data.get("session_id", ""),  # если нужно
            "dataType": seller_data.get("dataType", "seller"),
            "sellerName": seller_data.get("sellerName", ""),
            "sellerLink": slink,
            "sellerType": seller_data.get("sellerType", "Unknown"),
            "totalPages": seller_data.get("totalPages", 1),
            "currentPage": seller_data.get("currentPage", 1),
            "productIndex": seller_data.get("productIndex", 0)
            # Не добавляем created_at, updated_at, products, last_parsed_...
        }
        new_id = insert_seller(doc_to_insert)
        logger.debug(f"[upsert_seller_in_db] inserted => link={slink}, _id={new_id}")
        return new_id

def upsert_product_in_db(product_data):
    from app.db.database import products_collection

    plink = product_data["productLink"]
    existing = products_collection.find_one({"productLink": plink})
    if existing:
        product_data["updated_at"] = datetime.now()
        products_collection.update_one({"_id": existing["_id"]}, {"$set": product_data})
        logger.debug(f"[upsert_product_in_db] updated product => link={plink}")
        return existing["_id"]
    else:
        new_id = insert_product(product_data)
        logger.debug(f"[upsert_product_in_db] inserted product => link={plink}, _id={new_id}")
        return new_id

def normalize_seller_link(link: str) -> str:
    suffix = '/sklep'
    return link[:-len(suffix)] if link.endswith(suffix) else link

def _make_sku(k=5):
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=k))

def _handle_status_update(session_id, data):
    st = data.get('status')
    if st:
        log_final_session_state(session_id, st, "System")
    else:
        log_final_session_state(session_id, "Error", "System")

def _handle_log(session_id, data):
    msg = data.get('message', '')
    if not msg:
        logger.warning("[log] empty message => error")
        log_final_session_state(session_id, "Error", "System")
        return
    try:
        insert_log(session_id, msg)
    except Exception as ex:
        logger.error(f"[log] insert_log error => {ex}")
        log_final_session_state(session_id, "Error", "System")

async def _error_emit(sid, message):
    await sio.emit('error', {'message': message}, room=sid)
    logger.warning(f"[error_emit] => {message}")
