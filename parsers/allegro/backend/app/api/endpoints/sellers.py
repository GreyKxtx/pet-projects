from fastapi import APIRouter, HTTPException, Body
from bson import ObjectId

from app.db.database import (
    count_sellers,
    find_sellers,
    insert_seller,
    sellers_collection
)

router = APIRouter()

@router.get('/sellers')
def get_sellers(page: int = None, limit: int = None):
    """
    Возвращает список продавцов, с пагинацией.
    """
    try:
        if page is not None and limit is not None:
            total_items = count_sellers()
            sellers = list(find_sellers(skip=(page - 1) * limit, limit=limit))
            total_pages = (total_items + limit - 1) // limit
            return {
                "sellers": sellers,
                "totalItems": total_items,
                "currentPage": page,
                "totalPages": total_pages
            }
        else:
            sellers = list(find_sellers(skip=0, limit=0))
            return {"sellers": sellers}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post('/sellers')
def create_seller(
        sellerName: str = Body(...),
        sellerLink: str = Body(...),
        sellerType: str = Body(...),
):
    """
    Создаёт нового продавца в MongoDB.
    """
    try:
        seller_data = {
            "dataType": "seller",
            "sellerName": sellerName,
            "sellerLink": sellerLink,
            "sellerType": sellerType,
        }
        result = insert_seller(seller_data)
        if not result.inserted_id:
            raise HTTPException(status_code=400, detail="Could not insert seller.")

        return {
            "success": True,
            "message": "Seller created successfully.",
            "inserted_id": str(result.inserted_id)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.patch('/sellers/{seller_id}')
def update_seller(
        seller_id: str,
        sellerName: str = Body(None),
        sellerLink: str = Body(None),
        sellerType: str = Body(None),
):
    """
    Частичное обновление полей продавца.
    Если поле не передали – оно не меняется.
    """
    try:
        if not ObjectId.is_valid(seller_id):
            raise HTTPException(status_code=400, detail="Invalid seller_id")

        update_data = {}
        if sellerName is not None:
            update_data["sellerName"] = sellerName
        if sellerLink is not None:
            update_data["sellerLink"] = sellerLink
        if sellerType is not None:
            update_data["sellerType"] = sellerType

        if not update_data:
            return {"updated": False, "message": "No fields to update."}

        result = sellers_collection.update_one(
            {"_id": ObjectId(seller_id)},
            {"$set": update_data}
        )
        if result.modified_count == 1:
            return {"updated": True, "message": "Seller updated successfully."}
        else:
            return {"updated": False, "message": "Seller not found or nothing changed."}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete('/sellers/{seller_id}')
def delete_seller(seller_id: str):
    """
    Удаляет продавца по ObjectId (seller_id).
    """
    try:
        if not ObjectId.is_valid(seller_id):
            raise HTTPException(status_code=400, detail="Invalid seller_id")

        result = sellers_collection.delete_one({"_id": ObjectId(seller_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Seller not found")

        return {"success": True, "message": "Seller deleted successfully."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
