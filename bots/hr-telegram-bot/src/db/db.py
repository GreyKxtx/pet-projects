# src/utils/db.py

from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")

client = AsyncIOMotorClient(MONGODB_URI)
db = client["telegram_bot_db"]

# Коллекции
vacancies_collection = db["vacancies"]
questionnaires_collection = db["questionnaires"]
candidates_collection = db["candidates"]  # Новая коллекция для хранения данных кандидатов
