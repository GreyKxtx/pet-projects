from datetime import datetime

from fastapi import APIRouter, HTTPException, Query, Body
from app.db.database import count_products, find_products, update_category, insert_product
from app.models.models import Product

router = APIRouter()

@router.get('/products')
def view_products(
        category: str = None,
        search: str = None,
        status: bool = None,
        sortOrder: str = None,
        page: int = 1,
        limit: int = 10
):
    try:
        query = {}
        if category:
            query['category'] = {'$regex': f'^{category}$', '$options': 'i'}
        if search:
            query['title'] = {'$regex': search, '$options': 'i'}
        if status is not None:
            query['Status'] = status  # Предполагается, что 'Status' — булево поле

        sort = None
        if sortOrder:
            sort_field = 'listed_at'
            sort_direction = -1 if sortOrder == 'new-to-old' else 1
            sort = [(sort_field, sort_direction)]
            # Не добавляем условие 'listed_at': {'$exists': True}, чтобы не исключать продукты без этого поля

        total_items = count_products(query)
        total_pages = (total_items + limit - 1) // limit

        products = list(find_products(
            query,
            skip=(page - 1) * limit,
            limit=limit,
            sort=sort
        ))

        return {
            "products": products,
            "totalItems": total_items,
            "currentPage": page,
            "totalPages": total_pages,
            "hasNext": page < total_pages,
            "hasPrev": page > 1,
            "nextPage": page + 1 if page < total_pages else None,
            "prevPage": page - 1 if page > 1 else None
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/products", response_model=Product)
def create_product(product: Product):
    """
    Принимает модель Product целиком,
    сохраняет в MongoDB, возвращает сохранённый документ.
    """
    try:
        # Сериализуем модель в словарь (с учётом alias).
        doc = product.dict(by_alias=True)

        # Если хотите проставить некоторые поля по умолчанию (например, created_at)
        if not doc.get("created_at"):
            doc["created_at"] = datetime.utcnow()

        # Вставляем в БД
        result = insert_product(doc)
        if not result.inserted_id:
            raise HTTPException(status_code=400, detail="Could not insert product.")

        # Прописываем _id обратно (т.к. вставка вернёт ObjectId)
        doc["_id"] = str(result.inserted_id)

        # Возвращаем «новый» объект как модель Product
        return Product(**doc)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))