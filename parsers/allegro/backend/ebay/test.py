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
        siteid='0',        # или 100 (Motors) — зависит от того, где у вас аккаунт
        config_file=None
    )

def get_user_info():
    """
    Вызывает метод GetUser, возвращает словарь с подробной инфой о текущем пользователе.
    """
    try:
        conn = get_ebay_connection()
        response = conn.execute('GetUser', {'DetailLevel': 'ReturnAll'})
        data = response.dict()
        return data
    except ConnectionError as e:
        print("Ошибка соединения:", e)
        if e.response:
            print("Ответ API:", e.response.dict())
        return None

if __name__ == "__main__":
    user_data = get_user_info()
    if user_data:
        print("GetUser =>", user_data)
    else:
        print("Не удалось получить информацию о пользователе.")
