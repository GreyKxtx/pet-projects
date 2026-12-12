# populate_vacancies.py
from motor.motor_asyncio import AsyncIOMotorClient
import asyncio

# Настройки подключения к MongoDB
MONGODB_URI = "mongodb://localhost:27017/telegram_bot_db"
client = AsyncIOMotorClient(MONGODB_URI)
db = client["telegram_bot_db"]
vacancies_collection = db["vacancies"]

# Пример данных для вакансий
vacancies = [
    {
        "title": "Python Developer",
        "description": "Работа с большими данными и веб-сервисами на Python. Опыт работы от 2 лет.",
        "requirements": [
            "Знание Python и Django",
            "Опыт работы с базами данных",
            "Умение работать в команде"
        ],
        "salary": "от 1500 USD"
    },
    {
        "title": "Frontend Developer",
        "description": "Разработка интерфейсов с использованием React и Vue.js. Опыт работы от 1 года.",
        "requirements": [
            "Опыт работы с JavaScript и React",
            "Знание CSS и HTML",
            "Понимание принципов UX/UI"
        ],
        "salary": "от 1200 USD"
    },
    {
        "title": "Data Scientist",
        "description": "Анализ данных и создание моделей машинного обучения. Опыт работы от 3 лет.",
        "requirements": [
            "Знание Python и библиотек для анализа данных",
            "Опыт работы с SQL",
            "Понимание статистики и алгоритмов ML"
        ],
        "salary": "от 2000 USD"
    }
]

async def populate_db():
    # Добавляем вакансии в коллекцию
    result = await vacancies_collection.insert_many(vacancies)
    print(f"Вакансии добавлены с ID: {result.inserted_ids}")

# Запуск скрипта
if __name__ == "__main__":
    asyncio.run(populate_db())
