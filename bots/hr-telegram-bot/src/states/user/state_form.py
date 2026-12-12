from aiogram import Router, types
from aiogram.fsm.context import FSMContext
from src.utils.logging_config import setup_logger
from src.db.collections.questionnaire import save_questionnaire, send_questionnaire_to_hr
from src.db.collections.vacancies import get_vacancy_by_id
from src.states.user.states_user import Questionnaire
from datetime import datetime

router = Router()
logger = setup_logger()

async def start_questionnaire(message: types.Message, vacancy_id: str, state: FSMContext):
    vacancy = await get_vacancy_by_id(vacancy_id)
    await state.update_data(
        vacancy_id=vacancy_id,
        title=vacancy["title"],
        description=vacancy["description"],
        questions=vacancy.get("questions", [])
    )
    await state.set_state(Questionnaire.first_name)
    await message.answer("Пожалуйста, введите ваше имя:")

# Обработчики базовых данных
@router.message(Questionnaire.first_name)
async def process_first_name(message: types.Message, state: FSMContext):
    if len(message.text) < 2:
        await message.answer("Имя должно содержать минимум 2 символа. Попробуйте снова:")
        return
    await state.update_data(first_name=message.text)
    await state.set_state(Questionnaire.age)
    await message.answer("Введите ваш возраст:")

@router.message(Questionnaire.age)
async def process_age(message: types.Message, state: FSMContext):
    age_text = message.text.strip()
    if not age_text.isdigit() or not (18 <= int(age_text) <= 100):
        await message.answer("Возраст должен быть числом от 18 до 100. Попробуйте снова:")
        return
    await state.update_data(age=int(age_text))
    await state.set_state(Questionnaire.country)
    await message.answer("Введите страну проживания:")

@router.message(Questionnaire.country)
async def process_country(message: types.Message, state: FSMContext):
    country = message.text.strip()
    if len(country) < 2:
        await message.answer("Страна должна содержать минимум 2 символа. Попробуйте снова:")
        return
    await state.update_data(country=country)
    await state.set_state(Questionnaire.vacancy_source)
    await message.answer("Откуда вы узнали о вакансии?")

@router.message(Questionnaire.vacancy_source)
async def process_vacancy_source(message: types.Message, state: FSMContext):
    await state.update_data(vacancy_source=message.text.strip())

    data = await state.get_data()
    questions = data.get("questions", [])

    if questions:
        await state.update_data(questionnaire=[], current_question_index=0)
        first_question = questions[0]
        await state.update_data(current_question=first_question, current_question_index=1)
        await state.set_state(Questionnaire.vacancy_questions)
        await message.answer(
            "Благодарим вас за интерес к нашей вакансии. Для более точной оценки вашего уровня опыта, "
            "пожалуйста, ответьте на несколько вопросов. Старайтесь давать развернутые и подробные ответы."
        )
        await message.answer(first_question)
    else:
        await state.set_state(Questionnaire.additional_comments)
        await message.answer("Добавьте дополнительные комментарии (если есть):")

@router.message(Questionnaire.vacancy_questions)
async def handle_vacancy_questions(message: types.Message, state: FSMContext):
    data = await state.get_data()
    questions = data.get("questions", [])
    current_index = data.get("current_question_index", 0)

    questionnaire = data.get("questionnaire", [])
    questionnaire.append({
        "question_id": current_index,
        "question": data["current_question"],
        "answer": message.text.strip()
    })
    await state.update_data(questionnaire=questionnaire)

    if current_index < len(questions):
        next_question = questions[current_index]
        await state.update_data(current_question=next_question, current_question_index=current_index + 1)
        await message.answer(next_question)
    else:
        await state.set_state(Questionnaire.additional_comments)
        await message.answer("Добавьте дополнительные комментарии (если есть):")

@router.message(Questionnaire.additional_comments)
async def process_additional_comments(message: types.Message, state: FSMContext):
    await state.update_data(additional_comments=message.text)
    data = await state.get_data()

    summary = (
            f"Пожалуйста, подтвердите введенные данные:\n"
            f"━━━━━━━━━━━━━━━━━━\n"
            f"👤 Имя: *{data['first_name']}*\n"
            f"🎂 Возраст: *{data['age']}*\n"
            f"🌍 Страна: *{data['country']}*\n"
            f"📌 Источник вакансии: *{data.get('vacancy_source', 'Не указано')}*\n"
            f"━━━━━━━━━━━━━━━━━━\n"
            f"💬 Дополнительные комментарии: *{data.get('additional_comments', 'Нет комментариев')}*\n"
            f"━━━━━━━━━━━━━━━━━━\n"
            f"📝 Ответы на вопросы по вакансии\n"
            f"━━━━━━━━━━━━━━━━━━\n" +
            "\n".join(
                f"❓ {q['question']}: {q['answer']}\n━━━━━━━━━━━━━━━━━━"
                for q in data.get("questionnaire", [])
            ) +
            "\n\nВсе верно? (да/нет)"
    )

    await state.set_state(Questionnaire.confirm)
    await message.answer(summary, parse_mode='Markdown')

@router.message(Questionnaire.confirm)
async def process_confirmation(message: types.Message, state: FSMContext):
    if message.text.lower() not in ["да", "нет"]:
        await message.answer("Пожалуйста, ответьте 'да' или 'нет'.")
        return
    if message.text.lower() == "да":
        data = await state.get_data()
        data['submitted_at'] = datetime.now().isoformat()
        data['user_id'] = message.from_user.id
        await save_questionnaire(data)
        await message.answer("Спасибо! Ваша анкета отправлена HR-менеджеру.", reply_markup=types.ReplyKeyboardRemove())
        await send_questionnaire_to_hr(data, message.bot)
        await state.clear()
    else:
        await message.answer("Анкета отменена.", reply_markup=types.ReplyKeyboardRemove())
        await state.clear()
