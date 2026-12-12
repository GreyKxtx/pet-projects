from aiogram import Router, types
from aiogram.filters import Command
from aiogram.fsm.context import FSMContext
from src.utils.logging_config import setup_logger
from src.db.collections.vacancies import get_all_vacancies, get_vacancy_by_title
from src.states.user.state_form import start_questionnaire
from src.utils.roles import HR_IDS
from src.db.collections.questionnaire import save_candidate_answer, get_questionnaire_by_user_id
from src.states.hr.states_hr import CandidateResponseState
from src.keyboards.keyboard_user import get_start_keyboard


logger = setup_logger()
router = Router()

@router.message(Command("start"))
async def cmd_start(message: types.Message):
    logger.info(f"[User Start] Пользователь {message.from_user.id} запустил команду /start")
    await message.answer(
        "Привет! Нажмите кнопку ниже, чтобы посмотреть доступные вакансии.",
        reply_markup=get_start_keyboard()
    )
    logger.info("[User Start] Клавиатура с кнопкой 'Посмотреть вакансии' отправлена пользователю.")

@router.message(lambda message: message.text == "Посмотреть вакансии")
async def show_vacancies(message: types.Message):
    logger.info(f"[User Show Vacancies] Пользователь {message.from_user.id} запросил список вакансий.")
    vacancies = await get_all_vacancies()

    if not vacancies:
        logger.info("[User Show Vacancies] Нет доступных вакансий.")
        await message.answer("Извините, сейчас нет доступных вакансий.")
        return

    # Создаем клавиатуру с вакансиями
    buttons = [
        [types.KeyboardButton(text=vacancy['title'])] for vacancy in vacancies
    ]
    vacancies_keyboard = types.ReplyKeyboardMarkup(
        keyboard=buttons,
        resize_keyboard=True
    )

    await message.answer(
        "Выберите интересующую вас вакансию из списка ниже:",
        reply_markup=vacancies_keyboard
    )
    logger.info("[User Show Vacancies] Клавиатура с вакансиями отправлена пользователю.")

from aiogram import types
from aiogram.fsm.context import FSMContext
from src.utils.roles import HR_IDS
from src.db.collections.questionnaire import get_questionnaire_by_user_id, save_candidate_answer
import logging

logger = logging.getLogger(__name__)

def escape_markdown(text: str) -> str:
    return text.replace("_", "\\_").replace("*", "\\*").replace("[", "\\[").replace("`", "\\`").replace("(", "\\(").replace(")", "\\)")

@router.message(CandidateResponseState.waiting_for_response)
async def handle_candidate_response(message: types.Message, state: FSMContext):
    logger.info(f"[User Ответ на вопрос] Получен ответ от кандидата {message.from_user.id}")
    answer = message.text
    candidate_id = message.from_user.id

    # Получаем вопрос из состояния
    data = await state.get_data()
    question = data.get("question", "неизвестный вопрос")

    # Загружаем данные кандидата из базы данных для получения имени
    candidate = await get_questionnaire_by_user_id(candidate_id)
    candidate_name = candidate.get("first_name", "Имя не указано")
    username = message.from_user.username
    username_text = f"@{username}" if username else "без ника"

    # Сохранение ответа кандидата
    logger.info(f"[User Ответ на вопрос] Сохранение ответа кандидата {username_text}.")
    await save_candidate_answer(candidate_id, answer)

    await state.clear()

    # Формируем сообщение для отправки HR
    text = (
        f"📬 *Ответ на вопрос*\n"
        f"👤 Кандидат: {escape_markdown(candidate_name)} ({escape_markdown(username_text)})\n\n"
        f"❓ *Вопрос*: '{escape_markdown(question)}'\n\n"
        f"💬 *Ответ*: {escape_markdown(answer)}"
    )

    # Отправляем ответ HR
    for hr_id in HR_IDS:
        logger.info(f"[User Ответ на вопрос] Ответ кандидата {username_text} на вопрос '{question}' отправлен HR {hr_id}.")
        await message.bot.send_message(
            chat_id=hr_id,
            text=text,
            parse_mode="Markdown"
        )

    await message.answer("Ваш ответ отправлен HR-менеджеру.")
    logger.info(f"[User Ответ на вопрос] Ответ кандидата {username_text} успешно отправлен HR.")



@router.message()
async def vacancy_selection(message: types.Message, state: FSMContext):
    # Проверка текущего состояния
    current_state = await state.get_state()
    logger.info(f"[User Выбор вакансии] Текущее состояние пользователя {message.from_user.id}: {current_state}")

    # Проверяем, установлено ли состояние ожидания ответа для пользователя
    if current_state == CandidateResponseState.waiting_for_response.state:
        await handle_candidate_response(message, state)
        return

    # Обычная логика выбора вакансии
    vacancy_title = message.text
    vacancy = await get_vacancy_by_title(vacancy_title)

    if vacancy:
        # Сохраняем выбранную вакансию в состояние
        await state.update_data(selected_vacancy=vacancy)

        # Клавиатура с inline кнопками "Да" и "Нет" для подтверждения требований
        confirmation_keyboard = types.InlineKeyboardMarkup(
            inline_keyboard=[
                [
                    types.InlineKeyboardButton(text="Да", callback_data="confirm_yes"),
                    types.InlineKeyboardButton(text="Нет", callback_data="confirm_no")
                ]
            ]
        )

        await message.answer(
            (
                "🎉 *Вы выбрали вакансию!*\n"
                "━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n"
                f"💼 *Название вакансии*: *{vacancy['title']}*\n"
                "━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n"
                f"📜 *Описание вакансии*:\n{vacancy['description']}\n"
                "━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n"
                "❓ *Вы подходите по требованиям?*"
            ),
            parse_mode="Markdown",
            reply_markup=confirmation_keyboard
        )
        logger.info(f"[User Выбор вакансии] Пользователь {message.from_user.id} выбрал вакансию '{vacancy_title}'.")
    else:
        logger.warning(f"[User Выбор вакансии] Вакансия '{vacancy_title}' не найдена.")
        await message.answer("Пожалуйста, выберите вакансию из списка.")

@router.callback_query(lambda c: c.data in ["confirm_yes", "confirm_no"])
async def confirm_requirements(callback_query: types.CallbackQuery, state: FSMContext):
    response = callback_query.data
    data = await state.get_data()
    selected_vacancy = data.get("selected_vacancy")

    if response == "confirm_yes":
        await callback_query.message.answer(
            "Пожалуйста, заполните анкету, чтобы продолжить.",
            reply_markup=types.ReplyKeyboardRemove()
        )
        logger.info(f"[User Подтверждение] Пользователь {callback_query.from_user.id} подтвердил соответствие требованиям для вакансии '{selected_vacancy['title']}'.")
        await start_questionnaire(callback_query.message, selected_vacancy['_id'], state)
    else:
        await callback_query.message.answer("Спасибо за интерес к вакансии. Вы можете выбрать другую вакансию из списка.")
        await show_vacancies(callback_query.message)
    await callback_query.answer()
