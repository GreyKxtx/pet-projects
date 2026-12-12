import os
import requests
from dotenv import load_dotenv

# 1) Загрузим переменные окружения из .env
load_dotenv()

# 2) Читаем ключи
APP_ID = os.getenv('APPID')
DEV_ID = os.getenv('DEVID')
CERT_ID = os.getenv('CERTID')
USER_TOKEN = os.getenv('TOKEN')
DOMAIN = os.getenv('DOMAIN', 'api.ebay.com')
COMPAT_LEVEL = os.getenv('EBAY_COMPAT_LEVEL', '1147')

# В данном примере нам критически важен лишь USER_TOKEN для EndItem,
# но оставим и другие переменные для полноты.

# ItemID, который хотим снять с продажи
ITEM_ID = "167299285660"

# Формируем XML-запрос к методe EndItem.
# Поле EndingReason может быть: NotAvailable, Incorrect, LostOrBroken, и т.д.
xml_request = f"""<?xml version="1.0" encoding="utf-8"?>
<EndItemRequest xmlns="urn:ebay:apis:eBLBaseComponents">
  <RequesterCredentials>
    <eBayAuthToken>{USER_TOKEN}</eBayAuthToken>
  </RequesterCredentials>
  <ItemID>{ITEM_ID}</ItemID>
  <EndingReason>NotAvailable</EndingReason>
</EndItemRequest>
"""

def end_item_on_ebay():
    """
    Отправляет запрос EndItem на Production среду eBay Trading API,
    чтобы снять листинг по указанному ItemID.
    """
    url = f"https://{DOMAIN}/ws/api.dll"  # для Production

    # Заголовки для eBay Trading API (SOAP/XML)
    headers = {
        "Content-Type": "text/xml",
        "X-EBAY-API-SITEID": "0",  # siteID = 0 (US)
        "X-EBAY-API-COMPATIBILITY-LEVEL": COMPAT_LEVEL,
        "X-EBAY-API-CALL-NAME": "EndItem"
    }

    try:
        response = requests.post(url, data=xml_request, headers=headers)
        print("==== eBay API Response ====")
        print(response.text)  # выводим текст ответа (XML)
        # Для полноценного анализа можно распарсить XML.
    except requests.RequestException as e:
        print("Error during EndItem call:", e)

if __name__ == "__main__":
    end_item_on_ebay()
