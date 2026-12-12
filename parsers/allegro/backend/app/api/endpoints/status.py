# app/api/endpoints/status.py

from fastapi import APIRouter, HTTPException
from app.db.database import get_session

router = APIRouter()

@router.get('/parsing-status')
def get_parsing_status(session_id: str = None):
    if session_id:
        session = get_session(session_id)
        if session:
            return {"status": session.get('status')}
        else:
            raise HTTPException(status_code=404, detail="Session not found")
    else:
        return {"status": "Ready"}
