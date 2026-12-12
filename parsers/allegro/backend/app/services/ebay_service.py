# app/services/ebay_service.py

import os
import sys
import json
import logging
import time
from html import escape
from datetime import datetime

from dotenv import load_dotenv
from ebaysdk.trading import Connection as Trading
from ebaysdk.exception import ConnectionError
from ebaysdk.finding import Connection as Finding
from bs4 import BeautifulSoup
import httpx
from bson import ObjectId  # Для работы с ObjectId

from app.db.database import products_collection

logging.basicConfig(
    level=logging.DEBUG,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(sys.stdout),
        logging.FileHandler("ebay_service.log", encoding='utf-8')
    ]
)

load_dotenv()


def validate_env_variables():
    """Проверяет наличие и корректность необходимых переменных окружения."""
    required_vars = {
        'APPID': 'Application ID (APPID)',
        'DEVID': 'Developer ID (DEVID)',
        'CERTID': 'Certificate ID (CERTID)',
        'TOKEN': 'Auth Token (TOKEN)',
        'DOMAIN': 'API Domain (DOMAIN)',
        'FINDING_APPID': 'Finding App ID'
    }

    missing_vars = []
    empty_vars = []

    for var, description in required_vars.items():
        value = os.getenv(var)
        if value is None:
            missing_vars.append(f"{var} ({description})")
        elif not value.strip():
            empty_vars.append(f"{var} ({description})")

    if missing_vars or empty_vars:
        if missing_vars:
            logging.error("Отсутствуют следующие переменные окружения:")
            for var in missing_vars:
                logging.error(f"  - {var}")
        if empty_vars:
            logging.error("Следующие переменные окружения пустые:")
            for var in empty_vars:
                logging.error(f"  - {var}")
        sys.exit(1)

    valid_domains = ['api.ebay.com', 'api.sandbox.ebay.com']
    domain = os.getenv('DOMAIN')
    if domain not in valid_domains:
        logging.error(
            f"Неверное значение DOMAIN: '{domain}'. "
            f"Должно быть одно из: {', '.join(valid_domains)}"
        )
        sys.exit(1)


def convert_to_serializable(obj):
    """Рекурсивно сериализуем объекты (ObjectId, datetime и т.п.) в JSON."""
    if isinstance(obj, dict):
        return {k: convert_to_serializable(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [convert_to_serializable(item) for item in obj]
    elif isinstance(obj, ObjectId):
        return str(obj)
    elif isinstance(obj, datetime):
        return obj.isoformat()
    else:
        return obj


def escape_special_characters(text):
    """Экранируем спецсимволы HTML в тексте."""
    soup = BeautifulSoup(text, 'html.parser')
    for element in soup.descendants:
        if isinstance(element, str):
            escaped_str = escape(element, quote=False)
            element.replace_with(escaped_str)
    return str(soup)


def get_ebay_connection():
    """
    Подключаемся к eBay Motors (Trading API), siteid=100.
    """
    try:
        connection = Trading(
            appid=os.getenv('APPID'),
            devid=os.getenv('DEVID'),
            certid=os.getenv('CERTID'),
            token=os.getenv('TOKEN'),
            domain=os.getenv('DOMAIN'),
            siteid='100',
            config_file=None
        )
        logging.info("Успешное подключение к eBay Trading API (eBay Motors).")
        return connection
    except Exception as e:
        logging.error(f"Ошибка при подключении к eBay API: {e}")
        raise


def translate_to_english_via_google(text, source_lang='pl', target_lang='en'):
    """Простой перевод через Google Translate (мобильную версию сайта)."""
    base_url = "https://translate.google.com/m"
    params = {"hl": "ru", "sl": source_lang, "tl": target_lang, "q": text}
    headers = {"User-Agent": "Mozilla/5.0"}
    try:
        response = httpx.get(base_url, params=params, headers=headers)
        logging.info(f"HTTP Request: GET {response.url} {response.status_code}")
        if response.status_code == 200:
            soup = BeautifulSoup(response.text, 'html.parser')
            elem = soup.find("div", {"class": "result-container"})
            if elem:
                translated_text = elem.text.strip()
                logging.info(f"Переведённый текст: {translated_text}")
                return translated_text
            else:
                logging.warning("Перевод не найден.")
                return "Translation not found."
        else:
            logging.error(f"Ошибка HTTP-запроса: {response.status_code}")
            return f"HTTP Error: {response.status_code}"
    except Exception as e:
        logging.error(f"Ошибка при выполнении запроса: {e}")
        return f"Request Error: {e}"


def get_currency_rate(from_currency='PLN', to_currency='USD'):
    """Получаем курс через EXCHANGE_RATE_API_KEY или None."""
    api_key = os.getenv('EXCHANGE_RATE_API_KEY')
    if not api_key:
        logging.warning(
            "EXCHANGE_RATE_API_KEY не установлен. Используется фиксированный курс."
        )
        return None
    url = f"https://v6.exchangerate-api.com/v6/{api_key}/pair/{from_currency}/{to_currency}"
    try:
        response = httpx.get(url)
        if response.status_code == 200:
            data = response.json()
            if data['result'] == 'success':
                rate = data['conversion_rate']
                logging.info(f"Курс {from_currency} -> {to_currency}: {rate}")
                return rate
            else:
                logging.error(f"Ошибка API ExchangeRate: {data['error-type']}")
                return None
        else:
            logging.error(f"Ошибка HTTP к ExchangeRate-API: {response.status_code}")
            return None
    except Exception as e:
        logging.error(f"Ошибка при получении курса валют: {e}")
        return None


def get_category_by_finding_api(title_keywords, max_results=20):
    """
    С помощью Finding API (findItemsByKeywords) пытаемся найти похожие листинги
    и смотрим, в каких категориях они выставлены. Возвращаем ID самой частой.
    Если ничего не нашли, вернём None.
    """
    try:
        appid_finding = os.getenv("FINDING_APPID")
        if not appid_finding:
            logging.warning("FINDING_APPID не задан, пропускаем Finding API.")
            return None

        finding_api = Finding(
            appid=appid_finding,
            config_file=None,
            siteid="EBAY-US",
        )
        req_data = {
            "keywords": title_keywords,
            "paginationInput": {"entriesPerPage": str(max_results)}
        }
        resp = finding_api.execute("findItemsByKeywords", req_data).dict()

        items = resp.get("searchResult", {}).get("item", [])
        if not items:
            logging.info("[Finding] Не нашли товаров по ключу.")
            return None

        from collections import Counter
        cat_counter = Counter()
        for it in items:
            cat = it.get("primaryCategory", {})
            cat_id = cat.get("categoryId")
            if cat_id:
                cat_counter[cat_id] += 1

        if not cat_counter:
            logging.info("[Finding] Пустой счётчик категорий.")
            return None

        best_cat_id, best_count = cat_counter.most_common(1)[0]
        logging.info(f"[Finding] Самая популярная категория: {best_cat_id} (count={best_count})")
        return best_cat_id

    except Exception as e:
        logging.error(f"[Finding] Ошибка: {e}")
        return None


def map_allegro_to_ebay(parsed_data, category_id, price_usd):
    """
    Мапим товар Allegro -> eBay (eBay Motors).
    Если description - это просто строка, не парсим как json.
    """
    try:
        raw_description = parsed_data.get("description", "")
        text_description = ""

        # Если description - dict, берём поле text
        if isinstance(raw_description, dict):
            logging.info("'description' — dict, берем ['text'].")
            text_description = raw_description.get("text", "")
            if not isinstance(text_description, str):
                text_description = ""
        elif isinstance(raw_description, str):
            logging.info("'description' — строка, используем как есть.")
            text_description = raw_description.strip()
        else:
            logging.warning("'description' не dict и не str, пропускаем.")

        escaped_description = text_description or "No description."
        title = parsed_data.get("title", "").strip() or "No Title"

        # Фотографии
        photos = parsed_data.get("photos", [])[:12]
        photos = [str(url).strip() for url in photos if str(url).strip()]

        CONDITION_ID = "1000"
        gallery_url = photos[0] if photos else None

        # IDs Business Policies
        PAYMENT_PROFILE_ID = "367492958022"
        RETURN_PROFILE_ID  = "367492957022"
        SHIPPING_PROFILE_ID= "367492956022"

        item = {
            "Item": {
                "Title": title,
                "Description": escaped_description,
                "PrimaryCategory": {"CategoryID": str(category_id)},
                "StartPrice": f"{price_usd:.2f}",
                "Country": "US",
                "Currency": "USD",
                "DispatchTimeMax": "3",
                "ListingDuration": "GTC",
                "ListingType": "FixedPriceItem",
                "PictureDetails": {
                    "GalleryType": "Gallery",
                    "PhotoDisplay": "PicturePack",
                    "GalleryURL": gallery_url if gallery_url else None,
                    "PictureURL": photos
                },
                "Quantity": str(parsed_data.get("quantity", 1)),
                "SKU": str(parsed_data.get("SKU", "")),
                "Site": "eBayMotors",
                "Location": "New York, NY",
                "ConditionID": CONDITION_ID,

                "SellerProfiles": {
                    "SellerPaymentProfile": {"PaymentProfileID": PAYMENT_PROFILE_ID},
                    "SellerReturnProfile":  {"ReturnProfileID":  RETURN_PROFILE_ID},
                    "SellerShippingProfile":{"ShippingProfileID":SHIPPING_PROFILE_ID}
                },

                "ItemSpecifics": {
                    "NameValueList": [
                        {"Name": "Brand", "Value": ["Rotinger"]},
                        {"Name": "Manufacturer Part Number", "Value": ["Does Not Apply"]},
                    ]
                }
            }
        }

        logging.info("[map_allegro_to_ebay] Данные для eBay Motors:\n"
                     + json.dumps(item, indent=2, ensure_ascii=False))
        return item

    except Exception as e:
        logging.error(f"[map_allegro_to_ebay] Ошибка: {e}")
        return None


def add_item(mapped_item):
    """
    Создаём листинг на eBay Motors (AddItem).
    Если всё ок, возвращаем {'ItemID': ..., 'ListingURL': ...}.
    Если eBay не вернул ссылку (ViewItemURL), формируем её вручную:
    https://www.ebay.com/itm/{ItemID}
    """
    try:
        conn = get_ebay_connection()
        resp = conn.execute('AddItem', mapped_item)
        logging.debug(f"XML Запрос:\n{conn.request}")
        logging.debug(f"XML Ответ:\n{resp.text}")

        rdict = resp.dict()
        ack = rdict.get('Ack', '').lower()
        if ack == 'success':
            item_id = rdict['ItemID']
            logging.info(f"Товар успешно добавлен. ItemID={item_id}")

            # eBay может не вернуть ViewItemURL. Попробуем его взять:
            # NOTE: Некоторые версии AddItemResponse уже содержат <Item> <ListingDetails> <ViewItemURL> ...
            # но если нет - мы просто сформируем вручную
            listing_details = rdict.get("Item", {}).get("ListingDetails", {})
            ebay_url = listing_details.get("ViewItemURL")

            if not ebay_url:
                ebay_url = f"https://www.ebay.com/itm/{item_id}"
                logging.info(f"Не удалось получить ViewItemURL, используем {ebay_url}")

            return {"ItemID": item_id, "ListingURL": ebay_url}
        else:
            # Предупреждения или ошибки
            errors = rdict.get("Errors", [])
            if not isinstance(errors, list):
                errors = [errors]
            for er in errors:
                logging.warning(f"Ошибка: {er.get('LongMessage')} (код={er.get('ErrorCode')})")

            logging.error("Не удалось добавить товар.")
            return None
    except ConnectionError as e:
        logging.error("[add_item] Ошибка соединения:")
        logging.error(e)
        if hasattr(e, 'response') and e.response:
            logging.error("Ответ API:")
            logging.error(json.dumps(e.response.dict(), indent=2, ensure_ascii=False))
        return None
    except Exception as e:
        logging.error(f"[add_item] Исключение: {e}")
        return None


def list_product_on_ebay(parsed_item, currency_rate=4.0):
    """
    1) Проверяем переменные окружения.
    2) Переводим категорию (pl->en) => translated_category.
    3) Ищем category_id через Finding API.
    4) Считаем цену (PLN -> USD) либо фиксированным курсом, либо через get_currency_rate().
    5) Формируем AddItem-параметры (map_allegro_to_ebay).
    6) Вызываем add_item => получаем ItemID, ListingURL.
    7) Сохраняем EbayLink в базе.
    """
    try:
        validate_env_variables()

        logging.debug(
            f"[list_product_on_ebay] Исходные данные: "
            + json.dumps(convert_to_serializable(parsed_item), indent=2, ensure_ascii=False)
        )

        # 1) Перевод категории
        translated_category = translate_to_english_via_google(parsed_item.get("category", ""))
        logging.info(f"[list_product_on_ebay] Перевод категории: '{translated_category}'")

        # 2) Автоподбор category_id
        cat_id = get_category_by_finding_api(translated_category)
        if not cat_id:
            logging.error("[list_product_on_ebay] Finding API не дал категорию. Прерываем.")
            return None
        logging.info(f"[list_product_on_ebay] Используем категорию: {cat_id}")

        # 3) Цена в PLN -> USD
        raw_price = parsed_item.get("price", "").replace(",", ".").split()[0]
        try:
            price_pln = float(raw_price)
        except ValueError:
            logging.error(f"[list_product_on_ebay] Неверный формат цены: '{parsed_item.get('price', '')}'")
            return None

        if currency_rate:
            price_usd = price_pln / currency_rate
            logging.info(f"[list_product_on_ebay] Цена: {price_pln} PLN = {price_usd:.2f} USD (фиксированный курс)")
        else:
            rate = get_currency_rate()
            if rate:
                price_usd = price_pln / rate
                logging.info(f"[list_product_on_ebay] Цена: {price_pln} PLN => {price_usd:.2f} USD (динамический курс)")
            else:
                logging.error("[list_product_on_ebay] Не найден EXCHANGE_RATE_API_KEY, прерываем.")
                return None

        # 4) map_allegro_to_ebay
        mapped = map_allegro_to_ebay(parsed_item, cat_id, price_usd)
        if not mapped:
            logging.error("[list_product_on_ebay] map_allegro_to_ebay=None.")
            return None

        # 5) AddItem (создаём листинг)
        listing_info = add_item(mapped)
        if listing_info:
            item_id = listing_info["ItemID"]
            ebay_link = listing_info["ListingURL"]

            # 6) Сохраняем EbayLink в базе
            sku = mapped["Item"]["SKU"]  # предполагаем, что SKU = parsed_item["SKU"]
            if sku:
                logging.info(f"[list_product_on_ebay] Сохраняем EbayLink для SKU={sku}: {ebay_link}")
                products_collection.update_one(
                    {"SKU": sku},
                    {"$set": {"EbayLink": ebay_link}}
                )
            else:
                logging.warning("[list_product_on_ebay] SKU не задан, не можем обновить DB.")

            logging.info(f"[list-on-ebay] Product listed successfully. eBay ItemID={item_id}")
            return {
                "success": True,
                "message": "Product listed on eBay successfully.",
                "ItemID": item_id,
                "ListingURL": ebay_link
            }
        else:
            logging.error("[list_product_on_ebay] Не удалось добавить товар (listing_info=None).")
            return None

    except Exception as e:
        logging.error(f"[list_product_on_ebay] Исключение: {e}")
        return None
