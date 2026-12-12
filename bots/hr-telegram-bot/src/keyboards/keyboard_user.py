from aiogram.types import ReplyKeyboardMarkup, KeyboardButton

def get_start_keyboard():
    """Клавиатура с кнопкой для просмотра вакансий."""
    keyboard = ReplyKeyboardMarkup(
        resize_keyboard=True,
        keyboard=[[KeyboardButton(text="Посмотреть вакансии")]]
    )
    return keyboard
