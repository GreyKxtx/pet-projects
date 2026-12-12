import os
import logging
import colorlog
from dotenv import load_dotenv
from aiogram import Bot, Dispatcher, types
from aiogram.types import ReplyKeyboardMarkup, KeyboardButton
from aiogram.filters import Command
from aiogram.fsm.storage.memory import MemoryStorage
from aiogram import Router
import asyncio

# Загрузка переменных из .env файла
load_dotenv()
API_TOKEN = os.getenv('API_TOKEN')  # Токен бота из .env

# Настройка логгера с цветным выводом
def setup_logger():
    """Настройка логгера с цветным выводом."""
    logger = logging.getLogger("bot_logger")

    if not logger.handlers:
        # Форматтер для цветного логирования
        log_format = (
            "%(log_color)s[%(asctime)s] [%(levelname)s] - %(message)s (%(filename)s:%(lineno)d)"
        )
        handler = colorlog.StreamHandler()
        handler.setFormatter(colorlog.ColoredFormatter(log_format))
        logger.addHandler(handler)
        logger.setLevel(logging.INFO)

    return logger

logger = setup_logger()  # Инициализация логгера

# Список каналов для проверки
CHANNELS = ['@test_11111x', '@test_2zezeze']


# Инициализация бота, диспетчера и маршрутизатора
bot = Bot(token=API_TOKEN)
dp = Dispatcher(storage=MemoryStorage())
router = Router()
dp.include_router(router)  # Добавляем router в диспетчер

# Клавиатура
start_button = KeyboardButton(text='Начать')
help_button = KeyboardButton(text='Помощь')
keyboard = ReplyKeyboardMarkup(keyboard=[[start_button, help_button]], resize_keyboard=True)

# Обработчик команды /start для первого запуска
@router.message(Command(commands=["start"]))
async def send_welcome(message: types.Message):
    await message.answer(
        "Привет! 👋 Я ваш помощник по выполнению заданий и заработку денег. Если вы готовы начать, просто нажмите кнопку 'Начать'.",
        reply_markup=keyboard
    )

# Обработчик первого нажатия кнопки "Начать"
@router.message(lambda message: message.text == "Начать")
async def start_task(message: types.Message):
    await message.answer("Отлично! 🎉 Ваше первое задание: подпишитесь на три канала ниже и нажмите кнопку 'Проверить'. Не забывайте, что важно подписаться на все указанные каналы!")
    for channel in CHANNELS:
        await message.answer(channel)

    # Меняем кнопку на "Проверить"
    check_button = KeyboardButton(text="Проверить")
    check_keyboard = ReplyKeyboardMarkup(keyboard=[[check_button]], resize_keyboard=True)
    await message.answer("После подписки нажмите 'Проверить'.", reply_markup=check_keyboard)

# Обработчик нажатия кнопки "Проверить" для проверки подписки
@router.message(lambda message: message.text == "Проверить")
async def check_subscriptions(message: types.Message):
    await message.answer("Спасибо! 📸 Я проверяю ваши подписки... Пожалуйста, подождите немного.")

    user_id = message.from_user.id
    missing_channels = []  # Список каналов, на которые пользователь не подписан

    for channel in CHANNELS:
        try:
            member = await bot.get_chat_member(chat_id=channel, user_id=user_id)
            if member.status == 'left':
                missing_channels.append(channel)  # Добавляем канал в список, если не подписан
        except Exception as e:
            logger.error(f"Ошибка при проверке подписки на {channel}: {e}")
            missing_channels.append(channel)  # Добавляем канал в список, если возникла ошибка проверки

    if missing_channels:
        channels_list = "\n".join(missing_channels)
        await message.answer(
            f"Упс! 😕 Вы не подписаны на следующие каналы. Пожалуйста, подпишитесь и нажмите 'Проверить' еще раз:\n\n{channels_list}"
        )
    else:
        await message.answer("Поздравляем! 🎊 Вы выполнили задание и заработали ХХХ. Средства будут зачислены на счет в течение недели. Важно быть подписанным на все каналы в течение недели. Спасибо за участие!")

# Обработчик нажатия кнопки 'Помощь'
@router.message(lambda message: message.text == "Помощь")
async def help_message(message: types.Message):
    await message.answer("Если вам нужна помощь или возникли вопросы, просто напишите 'Помощь', и я с радостью помогу!")

# Основная функция для запуска бота
async def main():
    logger.info("Запуск бота...")
    await dp.start_polling(bot)

# Запуск основного события
if __name__ == '__main__':
    asyncio.run(main())
