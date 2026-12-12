# app/api/endpoints/statistics.py

from fastapi import APIRouter, HTTPException
from app.db.database import aggregate_daily_added, count_total_parts, products_collection
from datetime import datetime, timedelta, timezone
from app.utils.constants import TIMEZONE

router = APIRouter()

# Эндпоинт для получения общего количества товаров на eBay
@router.get('/total-ads-on-ebay')
def get_total_ads_on_ebay():
    try:
        total_ads = products_collection.count_documents({'Status': True})
        return {'totalAdsOnEbay': total_ads}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Эндпоинт для получения данных по количеству товаров за каждый день за последние N дней
@router.get('/products-per-day')
def get_products_per_day(days: int = 30):
    try:
        pipeline = [
            {
                '$match': {
                    'created_at': {
                        '$gte': datetime.now(timezone.utc) - timedelta(days=days)
                    }
                }
            },
            {
                '$group': {
                    '_id': {
                        'year': {'$year': {'date': '$created_at', 'timezone': '+00:00'}},
                        'month': {'$month': {'date': '$created_at', 'timezone': '+00:00'}},
                        'day': {'$dayOfMonth': {'date': '$created_at', 'timezone': '+00:00'}}
                    },
                    'count': {'$sum': 1}
                }
            },
            {
                '$sort': {'_id': 1}
            }
        ]
        result = list(products_collection.aggregate(pipeline))
        data = [
            {
                'date': datetime(
                    item['_id']['year'],
                    item['_id']['month'],
                    item['_id']['day'],
                    tzinfo=timezone.utc
                ).isoformat(),
                'count': item['count']
            }
            for item in result
        ]
        return {'data': data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Эндпоинт для получения общего количества частей
@router.get('/total-parts')
def get_total_parts():
    try:
        total_parts = count_total_parts()
        return {"totalParts": total_parts}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Server error")

# Эндпоинт для получения ежедневного добавления за последние 30 дней
@router.get('/daily-added')
def get_daily_added():
    try:
        thirty_days_ago = datetime.now(timezone.utc) - timedelta(days=30)
        daily_added = list(aggregate_daily_added(thirty_days_ago))
        for entry in daily_added:
            entry['date'] = entry['date'].strftime('%d-%m-%Y %H:%M:%S')
        return {"dailyAdded": daily_added}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Server error")

# Новый эндпоинт для получения добавленных товаров по категориям за последние 24 часа
@router.get('/added-by-category-last-24-hours')
def get_added_by_category_last_24_hours():
    try:
        now = datetime.now(timezone.utc)
        last_24_hours = now - timedelta(hours=24)
        pipeline = [
            {
                '$match': {
                    'created_at': {
                        '$gte': last_24_hours
                    }
                }
            },
            {
                '$group': {
                    '_id': '$category',  # Предполагается, что поле категории называется 'category'
                    'count': {'$sum': 1}
                }
            },
            {
                '$sort': {'count': -1}  # Сортировка по убыванию количества
            }
        ]
        result = list(products_collection.aggregate(pipeline))
        data = [
            {
                'category': item['_id'],
                'count': item['count']
            }
            for item in result
        ]
        return {'data': data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
