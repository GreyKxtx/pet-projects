from aiogram.types import ReplyKeyboardMarkup, KeyboardButton, InlineKeyboardMarkup, InlineKeyboardButton

# Основное меню для HR
hr_keyboard = ReplyKeyboardMarkup(
    keyboard=[
        [KeyboardButton(text="Управление вакансиями")],
        [KeyboardButton(text="Просмотр анкет")],
        [KeyboardButton(text="Задать дополнительный вопрос")]
    ],
    resize_keyboard=True
)

# Инлайн-клавиатура действий для кандидатов (в одну колонку)
def get_candidate_actions_keyboard(user_id, vacancy_id):
    return InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="Пригласить", callback_data=f"invite_{user_id}")],
        [InlineKeyboardButton(text="Отказать", callback_data=f"reject_{user_id}")],
        [InlineKeyboardButton(text="Предложить другую вакансию", callback_data=f"offer_{user_id}")],
        [InlineKeyboardButton(text="Отправить доп. информацию", callback_data=f"send_additional_info_{user_id}_{vacancy_id}")]
    ])

