# app/services/session_manager.py
import datetime
import threading
from app.db.database import sessions_collection
from fastapi import WebSocket
from typing import Dict

from app.utils.constants import TIMEZONE

sessions_lock = threading.Lock()
sessions: Dict[str, dict] = {}

def update_status(session_id, new_status):
    with sessions_lock:
        if session_id in sessions:
            sessions[session_id]['status'] = new_status
            websocket: WebSocket = sessions[session_id].get('websocket')
            if websocket:
                # Отправляем обновление статуса клиенту через WebSocket
                pass  # Реализация отправки сообщения через WebSocket
            try:
                sessions_collection.update_one(
                    {"session_id": session_id},
                    {"$set": {"status": new_status}},
                    upsert=True
                )
            except Exception as e:
                print(f"Ошибка при обновлении статуса сессии в базе данных: {str(e)}")

def create_session(session_id, link):
    with sessions_lock:
        sessions[session_id] = {
            'status': 'In Progress',
            'link': link,
            'websocket': None,
            'process': None
        }
        sessions_collection.insert_one({
            "session_id": session_id,
            "status": 'In Progress',
            "start_time": datetime.now(TIMEZONE),
            "end_time": None,
            "foundNumberOfElements": 0,
            "responsible": "System",
            "link": link
        })

def get_session(session_id):
    with sessions_lock:
        return sessions.get(session_id)

def delete_session(session_id):
    with sessions_lock:
        if session_id in sessions:
            del sessions[session_id]
