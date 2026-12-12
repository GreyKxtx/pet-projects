# main.py

import asyncio
import os
from aiogram import Bot, Dispatcher
from dotenv import load_dotenv
from src.handlers.user_handlers import router as user_router
from src.handlers.hr_handlers import router as hr_router
from src.states.user.state_form import router as questionnaire_router
from src.utils.logging_config import setup_logger
from src.utils.storage import storage  # Use the shared storage

# Настраиваем логгер
logger = setup_logger()

# Загрузка переменных окружения из файла .env
load_dotenv()

# Получаем токен из переменных окружения
API_TOKEN = os.getenv("TELEGRAM_API_TOKEN")

# Проверяем, что токен был загружен
if not API_TOKEN:
    logger.error("Не удалось получить токен. Проверьте файл .env")
    raise ValueError("Не удалось получить токен. Проверьте файл .env")

async def main():
    bot = Bot(token=API_TOKEN)
    dp = Dispatcher(storage=storage)

    # Подключаем роутеры, HR роутер должен быть выше
    dp.include_router(hr_router)             # Роутеры для HR
    dp.include_router(questionnaire_router)  # Роутер для анкеты
    dp.include_router(user_router)           # Роутеры для обычных пользователей

    logger.info("Бот запущен и работает!")
    await dp.start_polling(bot)

if __name__ == '__main__':
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        logger.info("Бот был отключен.")
