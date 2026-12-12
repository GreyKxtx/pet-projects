from notion_client import Client
import os
from dotenv import load_dotenv

load_dotenv()  # Загружаем переменные окружения

NOTION_TOKEN = os.getenv("NOTION_TOKEN")
PARENT_PAGE_ID = os.getenv("PARENT_PAGE_ID")

notion = Client(auth=NOTION_TOKEN)
