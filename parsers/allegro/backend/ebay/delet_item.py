import os

from dotenv import load_dotenv
from ebaysdk.trading import Connection as Trading
from ebaysdk.exception import ConnectionError

load_dotenv()

def get_ebay_connection():
    return Trading(
        appid=os.getenv('APPID'),
        devid=os.getenv('DEVID'),
        certid=os.getenv('CERTID'),
        token=os.getenv('TOKEN'),
        domain=os.getenv('DOMAIN'),
        siteid='100',        # или 100 (Motors) — зависит от того, где у вас аккаунт
        config_file=None
    )

def end_item(item_id):
    """
    Завершает (удаляет) лот на eBay с указанным ItemID.
    Возвращает словарь с результатом или None, если ошибка.
    """
    try:
        conn = get_ebay_connection()  # ваша функция, возвращающая Trading(...)

        # Параметры запроса
        request_data = {
            "ItemID": str(item_id),
            "EndingReason": "NotAvailable"  # или "LostOrBroken", "Incorrect", и т.д.
        }

        response = conn.execute("EndItem", request_data)
        result = response.dict()

        # Если всё прошло успешно, Ack будет Success или Warning
        if result.get("Ack") in ("Success", "Warning"):
            print(f"[end_item] Лот {item_id} завершён успешно.")
            return result
        else:
            print(f"[end_item] Не удалось завершить лот {item_id}.")
            print("Ответ eBay:", result)
            return None
    except ConnectionError as e:
        print("[end_item] Ошибка соединения:", e)
        if e.response:
            print("Ответ API:", e.response.dict())
        return None

if __name__ == "__main__":
    item_id_to_remove = "167299253275"  # ваш ItemID
    end_item(item_id_to_remove)
