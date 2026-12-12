from src.db.db import questionnaires_collection
from aiogram import Bot
from src.utils.roles import HR_IDS
from src.keyboards.keyboard_hr import get_candidate_actions_keyboard

async def save_questionnaire(data):
    # Удаляем избыточные поля перед сохранением
    filtered_data = {
        "vacancy_id": data.get("vacancy_id"),
        "title": data.get("title"),
        "description": data.get("description"),
        "first_name": data.get("first_name"),
        "age": data.get("age"),
        "country": data.get("country"),
        "vacancy_source": data.get("vacancy_source"),
        "questionnaire": data.get("questionnaire", []),
        "additional_comments": data.get("additional_comments"),
        "submitted_at": data.get("submitted_at"),
        "user_id": data.get("user_id")
    }
    await questionnaires_collection.insert_one(filtered_data)

async def send_questionnaire_to_hr(data, bot: Bot):
    hr_ids = HR_IDS  # список ID HR-менеджеров
    questionnaire = data.get("questionnaire", [])
    vacancy_id = data.get("vacancy_id")  # Предполагается, что vacancy_id передается в data

    # Пытаемся получить username кандидата из Telegram
    try:
        user_chat = await bot.get_chat(data['user_id'])
        username = f"@{user_chat.username}" if user_chat.username else "Не указан"
    except Exception as e:
        username = "Не удалось получить"

    message_text = (
            f"📋 Новая Анкета кандидата\n"
            f"━━━━━━━━━━━━━━━━━━\n"
            f"👤 Имя: {data.get('first_name', 'Неизвестно')}\n"
            f"🎂 Возраст: {data.get('age', 'Не указан')}\n"
            f"🌍 Страна: {data.get('country', 'Не указана')}\n"
            f"📌 Источник вакансии: {data.get('vacancy_source', 'Не указан')}\n"
            f"━━━━━━━━━━━━━━━━━━\n"
            f"💼 Вакансия\n"
            f"🔹 Название: {data.get('title', 'Не указана')}\n"
            f"🔸 Описание: {data.get('description', 'Описание не указано')}\n"
            f"━━━━━━━━━━━━━━━━━━\n"
            f"📝 Ответы на вопросы:\n"
            f"━━━━━━━━━━━━━━━━━━\n" +
            "\n".join(
                f"❓ Вопрос: {q['question']}\n\nОтвет: {q['answer']}\n━━━━━━━━━━━━━━━━━━"
                for q in questionnaire
            ) + "\n"
                f"💬 Дополнительные комментарии: {data.get('additional_comments', 'Нет комментариев')}\n"
                f"━━━━━━━━━━━━━━━━━━\n"
                f"🔑 Telegram Username: {username}\n"  # Включаем username кандидата
                f"📅 Дата отправки: {data.get('submitted_at', 'Не указана')}"
    )

    # Создаем клавиатуру действий для HR с передачей vacancy_id
    actions_keyboard = get_candidate_actions_keyboard(data['user_id'], vacancy_id)

    # Отправляем сообщение с текстом анкеты и клавиатурой каждому HR-менеджеру
    for hr_id in hr_ids:
        await bot.send_message(chat_id=hr_id, text=message_text, reply_markup=actions_keyboard)


async def get_all_candidates():
    candidates_cursor = questionnaires_collection.find()
    candidates = []
    async for candidate in candidates_cursor:
        candidates.append(candidate)
    return candidates

async def get_questionnaire_by_user_id(user_id):
    questionnaire = await questionnaires_collection.find_one({"user_id": user_id})
    return questionnaire

async def save_candidate_answer(user_id, answer):
    await questionnaires_collection.update_one(
        {"user_id": user_id},
        {"$set": {"hr_question_answer": answer}}
    )

async def notify_hr_about_answer(user_id, answer, bot: Bot):
    hr_ids = HR_IDS
    questionnaire = await get_questionnaire_by_user_id(user_id)
    message_text = (
        f"Кандидат {questionnaire['first_name']} ответил на ваш вопрос:\n\n"
        f"{answer}"
    )
    actions_keyboard = get_candidate_actions_keyboard(user_id)

    for hr_id in hr_ids:
        await bot.send_message(chat_id=hr_id, text=message_text, reply_markup=actions_keyboard)
