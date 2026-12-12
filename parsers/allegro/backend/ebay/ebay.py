import os
import sys
from dotenv import load_dotenv
from ebaysdk.trading import Connection as Trading
from ebaysdk.exception import ConnectionError
import json

# Загрузка переменных из файла .env
load_dotenv()

def validate_env_variables():
    """Проверяет наличие и корректность необходимых переменных окружения."""
    required_vars = {
        'APPID': 'Application ID (APPID)',
        'DEVID': 'Developer ID (DEVID)',
        'CERTID': 'Certificate ID (CERTID)',
        'TOKEN': 'Auth Token (TOKEN)',
        'DOMAIN': 'API Domain (DOMAIN)'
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
            print("Ошибка: Отсутствуют следующие переменные окружения:")
            for var in missing_vars:
                print(f"  - {var}")
        if empty_vars:
            print("Ошибка: Следующие переменные окружения пустые:")
            for var in empty_vars:
                print(f"  - {var}")
        sys.exit(1)

    # Дополнительная проверка для DOMAIN
    valid_domains = ['api.ebay.com', 'api.sandbox.ebay.com']
    domain = os.getenv('DOMAIN')
    if domain not in valid_domains:
        print(f"Ошибка: Неверное значение DOMAIN: '{domain}'. Должно быть одно из: {', '.join(valid_domains)}")
        sys.exit(1)

def get_ebay_connection():
    """Возвращает подключение к eBay Trading API."""
    try:
        connection = Trading(
            appid=os.getenv('APPID'),
            devid=os.getenv('DEVID'),
            certid=os.getenv('CERTID'),
            token=os.getenv('TOKEN'),
            domain=os.getenv('DOMAIN'),
            config_file=None  # Убедитесь, что не загружается конфигурационный файл по умолчанию
        )
        return connection
    except Exception as e:
        print("Ошибка при подключении к eBay API:", e)
        raise

def handle_no_data(message="Данные не найдены."):
    """Обрабатывает ситуацию, когда данные отсутствуют."""
    print(message)

def get_leaf_categories():
    """Получает и выводит все листовые категории из eBay."""
    try:
        api = get_ebay_connection()
        response = api.execute('GetCategories', {
            'CategorySiteID': 0,          # 0 для США
            'ViewAllNodes': True,
            'DetailLevel': 'ReturnAll',
            'LevelLimit': 0                # 0 для получения всех уровней
        })
        response_dict = response.dict()
        categories = response_dict.get('CategoryArray', {}).get('Category', [])

        # Фильтрация листовых категорий
        leaf_categories = [cat for cat in categories if cat.get('LeafCategory')]

        if leaf_categories:
            print("Листовые категории:")
            for category in leaf_categories:
                print(f"ID: {category['CategoryID']}, Название: {category['CategoryName']}")
        else:
            print("Листовые категории не найдены.")

        return leaf_categories

    except ConnectionError as e:
        print("Ошибка соединения:")
        print(e)
        if hasattr(e, 'response') and e.response:
            print(json.dumps(e.response.dict(), indent=2, ensure_ascii=False))
        return []
    except Exception as e:
        print("Произошла непредвиденная ошибка:", e)
        return []

def add_item(category_id):
    """Добавляет товар в указанную листовую категорию."""
    try:
        # Подключение к Trading API
        api = get_ebay_connection()

        # Определение параметров товара
        item = {
            "Item": {
                "Title": "Пример товара 2 ",
                "Description": "Описание твоего товара. 2 ",
                "PrimaryCategory": {"CategoryID": category_id},  # Используем выбранный ID листовой категории
                "StartPrice": "15.99",
                "ConditionID": "1000",  # 1000 = New
                "Country": "US",
                "Currency": "USD",
                "DispatchTimeMax": "3",
                "ListingDuration": "GTC",
                "ListingType": "FixedPriceItem",
                "PictureDetails": {
                    "PictureURL": ["https://example.com/image.jpg"]
                },
                "Quantity": "10",
                "ReturnPolicy": {
                    "ReturnsAcceptedOption": "ReturnsAccepted",
                    "ReturnsWithinOption": "Days_30",
                    "RefundOption": "MoneyBack",
                    "ShippingCostPaidByOption": "Buyer"
                },
                "ShippingDetails": {
                    "ShippingType": "Flat",
                    "ShippingServiceOptions": {
                        "ShippingService": "USPSMedia",
                        "ShippingServiceCost": "2.50",
                        "ShippingServiceAdditionalCost": "1.00"  # Добавлено значение для дополнительной стоимости
                    }
                },
                "Site": "US",
                "Location": "New York, NY"  # Обязательное поле: местоположение товара
            }
        }

        # Вызов метода AddItem
        response = api.execute('AddItem', item)

        # Обработка ответа
        response_dict = response.dict()
        if 'ItemID' in response_dict:
            print("Товар успешно добавлен. Item ID:", response_dict['ItemID'])
        else:
            handle_no_data("Произошла ошибка при добавлении товара.")
            print(json.dumps(response_dict, indent=2, ensure_ascii=False))

    except ConnectionError as e:
        print("Ошибка соединения:")
        print(e)
        if hasattr(e, 'response') and e.response:
            print(json.dumps(e.response.dict(), indent=2, ensure_ascii=False))
    except Exception as e:
        print("Произошла непредвиденная ошибка:", e)

def get_main_categories():
    """Получает и выводит основные категории первого уровня из eBay."""
    try:
        api = get_ebay_connection()
        response = api.execute('GetCategories', {
            'CategorySiteID': 0,          # 0 для США
            'ViewAllNodes': True,
            'DetailLevel': 'ReturnAll',
            'LevelLimit': 1                # Только первый уровень категорий
        })
        response_dict = response.dict()
        categories = response_dict.get('CategoryArray', {}).get('Category', [])

        if categories:
            print("Основные категории:")
            for category in categories:
                print(f"ID: {category['CategoryID']}, Название: {category['CategoryName']}")
        else:
            print("Основные категории не найдены.")

    except ConnectionError as e:
        print("Ошибка соединения:")
        print(e)
        if hasattr(e, 'response') and e.response:
            print(json.dumps(e.response.dict(), indent=2, ensure_ascii=False))
    except Exception as e:
        print("Произошла непредвиденная ошибка:", e)


if __name__ == "__main__":

    print("Получение листовых категорий...")
    add_item(14111)

