from aiogram import Router, types, F
from aiogram.filters import Command
from aiogram.fsm.context import FSMContext
from aiogram.fsm.storage.base import StorageKey
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton, KeyboardButton, ReplyKeyboardMarkup
from src.keyboards.keyboard_hr import hr_keyboard, get_candidate_actions_keyboard
from src.filters.is_hr_filter import IsHRFilter
from src.db.collections.questionnaire import get_all_candidates
from src.states.hr.states_hr import CandidateResponseState, HRQuestions
from src.handlers.vacancy_management import router as vacancy_management_router  # Импортируем для подключения

import logging

router = Router()
router.message.filter(IsHRFilter())
router.callback_query.filter(IsHRFilter())

logger = logging.getLogger(__name__)

# Подключаем роутер управления вакансиями
router.include_router(vacancy_management_router)

@router.message(Command("start"))
async def cmd_start(message: types.Message):
    await message.answer("Здравствуйте, HR! Вот доступные вам команды:", reply_markup=hr_keyboard)
    logger.info(f"[HR START] HR пользователь {message.from_user.id} запустил команду /start.")

@router.message(F.text == "Управление вакансиями")
async def manage_vacancies_menu(message: types.Message):
    """Меню выбора между созданием новой вакансии или просмотром существующих."""
    keyboard = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="Создать вакансию", callback_data="vacancy_create")],
        [InlineKeyboardButton(text="Просмотр вакансий", callback_data="vacancy_view")]
    ])
    await message.answer("Выберите действие для управления вакансиями:", reply_markup=keyboard)
    logger.info(f"[HR Управление вакансиями] HR пользователь {message.from_user.id} выбрал 'Управление вакансиями'.")

@router.message(F.text == "Просмотр анкет")
async def view_questionnaires(message: types.Message):
    logger.info("[HR Просмотр анкет] Получение всех кандидатов.")
    candidates = await get_all_candidates()

    if not candidates:
        await message.answer("Нет доступных анкет.")
        logger.info("[HR Просмотр анкет] Нет доступных анкет.")
        return

    for candidate in candidates:
        # Пытаемся получить username из Telegram
        try:
            user_chat = await message.bot.get_chat(candidate['user_id'])
            username = f"@{user_chat.username}" if user_chat.username else "Не указан"
        except Exception as e:
            username = "Не удалось получить"

        # Формируем текст сообщения с анкетой кандидата
        message_text = (
                f"📋 Анкета кандидата\n"
                f"━━━━━━━━━━━━━━━━━━\n"
                f"👤 Имя: {candidate.get('first_name', 'Неизвестно')}\n"
                f"🎂 Возраст: {candidate.get('age', 'Не указан')}\n"
                f"🌍 Страна: {candidate.get('country', 'Не указана')}\n"
                f"📌 Источник вакансии: {candidate.get('vacancy_source', 'Не указан')}\n"
                f"━━━━━━━━━━━━━━━━━━\n"
                f"💼 Вакансия\n"
                f"🔹 Название: {candidate.get('title', 'Не указана')}\n"
                f"🔸 Описание: {candidate.get('description', 'Описание не указано')}\n"
                f"━━━━━━━━━━━━━━━━━━\n"
                f"📝 Ответы на вопросы\n"
                f"━━━━━━━━━━━━━━━━━━\n" +
                "\n".join(
                    f"❓ Вопрос: {question['question']}\nОтвет: {question['answer']}\n━━━━━━━━━━━━━━━━━━"
                    for question in candidate.get('questionnaire', [])
                ) + "\n\n"
                    f"💬 Дополнительные комментарии: {candidate.get('additional_comments', 'Нет комментариев')}\n"
                    f"━━━━━━━━━━━━━━━━━━\n"
                    f"🔑 Telegram Username: {username}\n"  # Добавляем username
                    f"📅 Дата отправки: {candidate.get('submitted_at', 'Не указана')}"
        )

        # Генерируем клавиатуру действий
        actions_keyboard = get_candidate_actions_keyboard(candidate['user_id'], candidate['vacancy_id'])

        await message.answer(message_text, reply_markup=actions_keyboard)
        logger.info(f"[HR Просмотр анкет] Полная анкета кандидата {candidate.get('user_id', 'Не указан')} отправлена с действиями.")




@router.message(F.text == "Задать дополнительный вопрос")
async def hr_start_additional_question(message: types.Message, state: FSMContext):
    logger.info("[HR Дополнительный вопрос] Запуск процесса для выбора кандидата.")
    candidates = await get_all_candidates()
    if not candidates:
        await message.answer("Нет доступных кандидатов.")
        logger.info("[HR Дополнительный вопрос] Нет доступных кандидатов для отправки вопроса.")
        return

    buttons = []
    # Словарь для сопоставления username и user_id
    candidate_dict = {}

    for candidate in candidates:
        user_id = candidate.get('user_id')
        try:
            user = await message.bot.get_chat(user_id)
            username = user.username if user.username else "без ника"
        except Exception as e:
            logger.error(f"[HR Дополнительный вопрос] Не удалось получить username для user_id {user_id}: {e}")
            username = "без ника"

        # Визуально показываем имя и username, но сохраняем только user_id для дальнейшей обработки
        display_text = f"{candidate['first_name']} (@{username})"
        candidate_dict[display_text] = user_id  # Добавляем в словарь сопоставление текста и ID

        # Добавляем кнопку с текстом, но без user_id
        buttons.append([KeyboardButton(text=display_text)])

    # Сохраняем данные о кандидатах в состояние, чтобы позже их использовать
    await state.update_data(candidate_dict=candidate_dict)

    candidates_keyboard = ReplyKeyboardMarkup(
        keyboard=buttons,
        resize_keyboard=True
    )
    await state.set_state(HRQuestions.select_candidate)
    await message.answer("Выберите кандидата для отправки вопроса:", reply_markup=candidates_keyboard)
    logger.info("[HR Дополнительный вопрос] Состояние set: select_candidate.")

@router.message(HRQuestions.select_candidate)
async def hr_select_candidate(message: types.Message, state: FSMContext):
    selected_text = message.text  # Получаем текст, который выбрал HR
    data = await state.get_data()
    candidate_dict = data.get("candidate_dict", {})

    # Находим user_id по выбранному тексту
    user_id = candidate_dict.get(selected_text)
    if user_id is None:
        await message.answer("Ошибка: Кандидат не найден. Попробуйте снова.")
        logger.warning(f"[HR Дополнительный вопрос] Кандидат '{selected_text}' не найден.")
        return

    await state.update_data(candidate_user_id=user_id)
    await state.set_state(HRQuestions.ask_question)
    await message.answer("Введите ваш вопрос для кандидата:", reply_markup=types.ReplyKeyboardRemove())
    logger.info(f"[HR Дополнительный вопрос] Кандидат {user_id} выбран для отправки вопроса.")



@router.message(HRQuestions.ask_question)
async def hr_ask_question(message: types.Message, state: FSMContext):
    data = await state.get_data()
    candidate_user_id = data['candidate_user_id']
    question = message.text

    await state.update_data(question=question)
    bot = message.bot

    # Отправляем вопрос кандидату
    await bot.send_message(
        chat_id=candidate_user_id,
        text = (
            f"{' ' * 5}📩 *Вопрос от HR:*\n"  # Добавляем пробелы для приближенного выравнивания
            f"━━━━━━━━━━━━━━━━━━━━\n"
            f"❓ {question}\n"
            f"━━━━━━━━━━━━━━━━━━━━\n\n"
            f"🔹 *Пожалуйста, ответьте на этот вопрос.*"
        )
    )

    # Устанавливаем состояние ожидания ответа для кандидата
    candidate_key = StorageKey(bot_id=bot.id, chat_id=candidate_user_id, user_id=candidate_user_id)
    await state.storage.set_state(key=candidate_key, state=CandidateResponseState.waiting_for_response)
    await state.storage.update_data(key=candidate_key, data={"question": question})

    await message.answer("Вопрос отправлен кандидату. Ожидаем ответа.", reply_markup=hr_keyboard)
    logger.info(f"HR отправил вопрос кандидату {candidate_user_id}: {question} и установил состояние ожидания ответа.")

HR_ACTIONS = {"invite", "reject", "offer", "add"}

@router.callback_query(lambda c: any(c.data.startswith(f"{action}_") for action in HR_ACTIONS))
async def hr_action_callback(callback_query: types.CallbackQuery):
    try:
        action, user_id = callback_query.data.split('_')

        if not user_id.isdigit():
            logger.warning(f"Неверный формат user_id в callback_data: {callback_query.data}")
            await callback_query.answer("Произошла ошибка. Попробуйте снова.")
            return

        user_id = int(user_id)
        bot = callback_query.bot

        if action == "invite":
            await bot.send_message(
                chat_id=user_id,
                text="Благодарим вас за уделенное время на заполнение анкеты! "
                     "С радостью сообщаем, что вы приглашены на собеседование. "
                     "В ближайшее время с вами свяжется наш HR-менеджер для согласования удобного времени. "
                     "Обратите внимание, что собеседование пройдет в формате аудиозвонка в Telegram. "
                     "Ждем с нетерпением нашей встречи!"
            )
            await callback_query.message.answer("Кандидат приглашен на собеседование.", reply_markup=hr_keyboard)
            logger.info(f"[HR Callback] Кандидат {user_id} приглашен на собеседование.")
        elif action == "reject":
            await bot.send_message(
                chat_id=user_id,
                text="Благодарим вас за уделенное время и интерес к нашей компании. "
                     "К сожалению, на данный момент мы не можем предложить вам нашу вакансию. "
                     "Это было непростое решение, и мы уверены, что вы найдете подходящую возможность в будущем. "
                     "Желаем вам удачи в поисках и всего наилучшего! "
                     "С уважением, HR Manager"
            )
            await callback_query.message.answer("Кандидату отправлено сообщение об отказе.", reply_markup=hr_keyboard)
            logger.info(f"[HR Callback] Кандидат {user_id} получил сообщение об отказе.")
        elif action == "offer":
            await bot.send_message(
                chat_id=user_id,
                text="У нас есть другая вакансия, которая может вас заинтересовать. В ближайшее время с вами свяжется HR Manager!"
            )
            await callback_query.message.answer("Кандидату предложена другая вакансия.", reply_markup=hr_keyboard)
            logger.info(f"[HR Callback] Кандидату {user_id} предложена другая вакансия.")
        elif action == "add":
            await callback_query.message.answer("Кандидат добавлен в базу данных.", reply_markup=hr_keyboard)
            logger.info(f"[HR Callback] Кандидат {user_id} добавлен в базу данных.")

        await callback_query.answer()
    except Exception as e:
        await callback_query.answer("Произошла ошибка. Попробуйте снова.")
        logger.error(f"[HR Callback] Ошибка в обработчике callback_query: {e}")
