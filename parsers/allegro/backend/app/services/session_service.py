# app/services/session_service.py

from datetime import datetime
from app.db.database import (
    insert_session,
    get_session as db_get_session,
    update_session as db_update_session,
)
from app.services.logging_service import log_final_session_state
from app.utils.constants import TIMEZONE


def create_session(session_id, link):
    """
    Создаём запись о новой сессии только в БД (sessions_collection).
    """
    session_data = {
        "session_id": session_id,
        "status": "In Progress",
        "start_time": datetime.now(TIMEZONE),
        "end_time": None,
        "foundNumberOfElements": 0,
        "responsible": "System",
        "link": link,
    }
    insert_session(session_data)


def get_session(session_id):
    """
    Читаем данные сессии из Mongo (sessions_collection),
    вместо локального словаря.
    """
    return db_get_session(session_id)


def update_session_status(session_id, new_status):
    """
    Обновляем статус сессии в БД. Если статус Done / Stopped —
    проставляем end_time. Дополнительно логируем финальное состояние.
    """
    update_data = {"$set": {"status": new_status}}
    if new_status in ["Done", "Stopped"]:
        update_data["$set"]["end_time"] = datetime.now(TIMEZONE)

    db_update_session(session_id, update_data)
    # Логируем изменение статуса (может писать в отдельную коллекцию/logs):
    log_final_session_state(session_id, new_status, "System")


def delete_session(session_id):
    """
    При необходимости можно либо "мягко" пометить сессию удалённой,
    либо действительно удалить запись из БД.
    Ниже пример мягкого удаления (ставим статус 'Deleted').
    """
    update_data = {
        "$set": {
            "status": "Deleted",
            "end_time": datetime.now(TIMEZONE),
        }
    }
    db_update_session(session_id, update_data)
