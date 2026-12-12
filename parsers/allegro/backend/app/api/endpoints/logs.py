# app/api/endpoints/logs.py

from datetime import datetime, timedelta  # Исправленный импорт
from typing import Optional

from fastapi import APIRouter, HTTPException, Query
from app.db.database import get_session, get_sessions, sessions_collection
from app.utils.helpers import format_datetime

import logging

router = APIRouter()

# Настройка логирования
logger = logging.getLogger(__name__)

@router.get('/logs')
def get_final_log(session_id: str):
    session_log = get_session(session_id)
    if not session_log:
        raise HTTPException(status_code=404, detail="Session log not found")

    response = {
        "start_time": format_datetime(session_log.get("start_time")),
        "end_time": format_datetime(session_log.get("end_time")),
        "status": session_log.get("status", ""),
        "foundNumberOfElements": session_log.get("foundNumberOfElements", 0),
        "responsible": session_log.get("responsible", "")
    }
    return response

@router.get('/all-logs')
def get_all_logs(page: int = 1, limit: int = 100, date: Optional[str] = Query(None, description="Filter logs by date (YYYY-MM-DD)")):
    try:
        skip = (page - 1) * limit
        query = {}
        if date:
            try:
                # Парсим дату из строки
                start_date = datetime.strptime(date, '%Y-%m-%d')
                end_date = start_date + timedelta(days=1)
                query['start_time'] = {'$gte': start_date, '$lt': end_date}
            except ValueError as ve:
                logger.error(f"Invalid date format: {date}")
                raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD.")

        cursor = get_sessions(skip=skip, limit=limit, query=query)
        all_logs = []
        for log in cursor:
            formatted_log = {
                "start_time": format_datetime(log.get("start_time")),
                "end_time": format_datetime(log.get("end_time")),
                "status": log.get("status", ""),
                "foundNumberOfElements": log.get("foundNumberOfElements", 0),
                "responsible": log.get("responsible", "")
            }
            all_logs.append(formatted_log)

        total_logs = sessions_collection.count_documents(query)
        total_pages = (total_logs + limit - 1) // limit

        logger.info(f"Fetched {len(all_logs)} logs for page {page} with limit {limit} and date filter {date}")

        return {
            "logs": all_logs,
            "totalLogs": total_logs,
            "currentPage": page,
            "totalPages": total_pages
        }
    except HTTPException as he:
        raise he  # Пропускаем HTTPException дальше
    except Exception as e:
        logger.error(f"Error fetching logs: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")
