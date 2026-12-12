# app/api/endpoints/categories.py

from fastapi import APIRouter, HTTPException
from app.db.database import find_categories

router = APIRouter()

@router.get('/categories')
def get_categories():
    try:
        categories = list(find_categories())
        return {"status": "success", "data": categories}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Server error")
