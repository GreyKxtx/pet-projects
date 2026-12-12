# app/db/database.py

import logging
from datetime import datetime

from pymongo import MongoClient, ReturnDocument
from config import MONGO_URI, DB_NAME

client = MongoClient(MONGO_URI)
db = client[DB_NAME]

products_collection = db['products']
sellers_collection = db['sellers']
categories_collection = db['categories']
sessions_collection = db['sessions']
system_logs_collection = db['system_logs']

def update_product_listing_status(sku, status, listed_at=None):
    update_fields = {'Status': status}
    if listed_at:
        update_fields['listed_at'] = listed_at

    result = products_collection.update_one(
        {'SKU': sku},
        {'$set': update_fields},
        upsert=True
    )
    return result.modified_count > 0 or result.upserted_id is not None

def get_product_by_sku(sku):
    """Получает продукт из базы данных по SKU."""
    try:
        product = products_collection.find_one({"SKU": sku})
        if product:
            logging.info(f"Продукт с SKU {sku} найден.")
        else:
            logging.warning(f"Продукт с SKU {sku} не найден.")
        return product
    except Exception as e:
        logging.error(f"Ошибка при получении продукта по SKU {sku}: {e}")
        return None

def insert_product(product_data):
    return products_collection.insert_one(product_data)

def insert_seller(seller_data):
    return sellers_collection.insert_one(seller_data)

def update_category(category_name):
    existing_category = categories_collection.find_one({"categoryName": category_name})
    if existing_category:
        categories_collection.update_one(
            {"categoryName": category_name},
            {"$inc": {"productCount": 1}}
        )
    else:
        categories_collection.insert_one({
            "categoryName": category_name,
            "productCount": 1
        })

def insert_session(session_data):
    return sessions_collection.insert_one(session_data)

def update_session(session_id, update_data):
    sessions_collection.update_one({"session_id": session_id}, update_data)

def get_session(session_id):
    return sessions_collection.find_one({"session_id": session_id})

def get_sessions(skip: int, limit: int, query: dict = {}):
    return sessions_collection.find(query).skip(skip).limit(limit)

def insert_system_log(action, details=""):
    return system_logs_collection.insert_one({
        "action": action,
        "details": details,
        "timestamp": datetime.now()
    })

def count_products(query):
    return products_collection.count_documents(query)

def find_products(query, skip, limit, sort=None):
    cursor = products_collection.find(query, {"_id": 0}).skip(skip).limit(limit)
    if sort:
        cursor = cursor.sort(sort)
    return cursor

def count_sellers():
    return sellers_collection.count_documents({})

def find_sellers(skip, limit):
    cursor = sellers_collection.find({}, {}).skip(skip).limit(limit)
    results = []
    for doc in cursor:
        doc['_id'] = str(doc['_id'])  # конвертируем ObjectId -> string
        results.append(doc)
    return results

def find_categories():
    return categories_collection.find({}, {"_id": 0})

def aggregate_daily_added(thirty_days_ago):
    pipeline = [
        {"$match": {"created_at": {"$gte": thirty_days_ago}}},
        {"$group": {
            "_id": {
                "year": {"$year": "$created_at"},
                "month": {"$month": "$created_at"},
                "day": {"$dayOfMonth": "$created_at"}
            },
            "count": {"$sum": 1}
        }},
        {"$sort": {"_id.year": 1, "_id.month": 1, "_id.day": 1}},
        {"$project": {
            "_id": 0,
            "date": {
                "$dateFromParts": {
                    "year": "$_id.year",
                    "month": "$_id.month",
                    "day": "$_id.day"
                }
            },
            "count": 1
        }}
    ]
    return products_collection.aggregate(pipeline)

def count_total_parts():
    return products_collection.count_documents({})

def insert_log(session_id: str, message: str):
    log_entry = {
        "session_id": session_id,
        "message": message,
        "timestamp": datetime.utcnow()
    }
    db.logs.insert_one(log_entry)

def get_current_ebay_sku() -> str:
    """
    Возвращает текущий eBay SKU вида "EBAY-<число>" без инкремента счётчика.
    Если счётчик не существует, возвращает начальное значение "EBAY-1000".
    """
    try:
        counter_doc = db['ebaySkuCounters'].find_one({"_id": "ebay_sku"})
        if not counter_doc:
            return "Allegro-1"  # Начальное значение, если счётчик ещё не создан
        return f"EBAY-{counter_doc['lastValue']}"
    except Exception as e:
        logging.error(f"Ошибка при получении текущего eBay SKU: {e}")
        return "EBAY-ERROR"

def get_next_ebay_sku() -> str:
    """
    Возвращает следующий eBay SKU вида "EBAY-<число>" и увеличивает счётчик.
    Использует коллекцию "ebaySkuCounters" с документом:
      {
          "_id": "ebay_sku",
          "lastValue": <int>
      }
    """
    try:
        counter_doc = db['ebaySkuCounters'].find_one_and_update(
            {"_id": "ebay_sku"},
            {"$inc": {"lastValue": 1}},
            upsert=True,
            return_document=ReturnDocument.AFTER
        )
        if not counter_doc:
            # Если вдруг None — вставляем заново
            new_doc = {"_id": "ebay_sku", "lastValue": 1000}
            db['ebaySkuCounters'].insert_one(new_doc)
            return "EBAY-1000"

        next_value = counter_doc["lastValue"]
        return f"EBAY-{next_value}"

    except Exception as e:
        logging.error(f"Ошибка при инкременте eBay SKU: {e}")
        return "EBAY-ERROR"

def update_seller_stats(seller_link: str, product_index: int, current_page: int):
    result = db.sellers.update_one(
        {"sellerLink": seller_link},
        {
            "$set": {
                "last_parsed_index": product_index,
                "last_parsed_page": current_page
            }
        },
        upsert=True
    )
    return result.modified_count

def upsert_seller(seller_data):
    """
    Ищет продавца по sellerLink.
    Если находит — обновляет поля (sellerName, sellerType, updated_at).
    Если нет — вставляет новую запись.
    Возвращает _id документа.
    """
    seller_link = seller_data["sellerLink"]
    existing = sellers_collection.find_one({"sellerLink": seller_link})

    if existing:
        # Продавец найден => обновим нужные поля
        updated_fields = {
            "sellerName": seller_data["sellerName"],
            "sellerType": seller_data.get("sellerType", "Unknown"),
            "updated_at": datetime.now()
        }
        sellers_collection.update_one(
            {"_id": existing["_id"]},
            {"$set": updated_fields}
        )
        return existing["_id"]
    else:
        # Продавец не найден => вставим нового
        seller_data["created_at"] = datetime.now()
        seller_data.setdefault("sellerType", "Unknown")
        result = insert_seller(seller_data)
        return result.inserted_id
