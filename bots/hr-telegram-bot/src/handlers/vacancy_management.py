# src/handlers/vacancy_management.py

from aiogram import types, Router, F
from aiogram.fsm.context import FSMContext
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton
from src.db.collections.vacancies import delete_vacancy, update_vacancy, add_vacancy, get_all_vacancies, get_vacancy_by_id
from src.keyboards.keyboard_hr import get_candidate_actions_keyboard  # Импортируем функцию из keyboard_hr.py
from src.states.hr.states_hr import VacancyManagementStates
import logging

logger = logging.getLogger(__name__)
router = Router()

@router.callback_query(F.data == "vacancy_create")
async def add_vacancy_prompt(callback_query: types.CallbackQuery, state: FSMContext):
    await callback_query.message.answer("Введите название новой вакансии:")
    await state.set_state(VacancyManagementStates.add_vacancy_title)
    await callback_query.answer()

@router.message(VacancyManagementStates.add_vacancy_title)
async def add_vacancy_title(message: types.Message, state: FSMContext):
    await state.update_data(title=message.text)
    await message.answer("Введите описание вакансии:")
    await state.set_state(VacancyManagementStates.add_vacancy_description)

@router.message(VacancyManagementStates.add_vacancy_description)
async def add_vacancy_description(message: types.Message, state: FSMContext):
    data = await state.get_data()
    title = data.get("title")
    description = message.text
    vacancy_id = await add_vacancy(title=title, description=description, questions=[], additional_info="")
    await state.update_data(vacancy_id=vacancy_id)
    await message.answer(
        "Вакансия добавлена. Теперь добавьте вопросы для анкеты.\n"
        "Введите первый вопрос или напишите 'завершить', чтобы закончить."
    )
    await state.set_state(VacancyManagementStates.add_vacancy_question)
    logger.info(f"Вакансия '{title}' добавлена с ID {vacancy_id}. Ожидается добавление вопросов анкеты.")

@router.message(VacancyManagementStates.add_vacancy_question)
async def add_vacancy_question(message: types.Message, state: FSMContext):
    question = message.text.strip()
    if question.lower() == "завершить":
        await message.answer("Добавление вопросов завершено. Введите дополнительную информацию для вакансии или напишите 'пропустить'.")
        await state.set_state(VacancyManagementStates.additional_info)
        logger.info("Добавление вопросов анкеты завершено.")
        return

    data = await state.get_data()
    vacancy_id = data.get("vacancy_id")
    success = await update_vacancy(vacancy_id, push_question=question)
    if success:
        await message.answer("Вопрос добавлен. Хотите добавить еще один? Введите вопрос или напишите 'завершить'.")
        logger.info(f"Вопрос добавлен к вакансии ID {vacancy_id}: {question}")
    else:
        await message.answer("Ошибка при добавлении вопроса. Попробуйте снова.")
        logger.error(f"Ошибка при добавлении вопроса к вакансии ID {vacancy_id}: {question}")

@router.message(VacancyManagementStates.additional_info)
async def add_vacancy_additional_info(message: types.Message, state: FSMContext):
    additional_info = message.text.strip()
    if additional_info.lower() != "пропустить":
        data = await state.get_data()
        vacancy_id = data.get("vacancy_id")
        await update_vacancy(vacancy_id, additional_info=additional_info)

    # Создаем клавиатуру для главного меню HR
    keyboard = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="Создать новую вакансию", callback_data="vacancy_create")],
        [InlineKeyboardButton(text="Просмотр вакансий", callback_data="vacancy_view")]
    ])
    await message.answer("Вакансия полностью добавлена.", reply_markup=keyboard)
    await state.clear()

@router.callback_query(F.data == "vacancy_view")
async def view_vacancies(callback_query: types.CallbackQuery):
    vacancies = await get_all_vacancies()
    if not vacancies:
        await callback_query.message.answer("Нет доступных вакансий.")
        return
    for vacancy in vacancies:
        message_text = (
            f"💼 Вакансия: {vacancy['title']}\n"
            f"📃 Описание: {vacancy['description']}\n"
            f"📋 Доп. информация: {vacancy.get('additional_info', 'Нет')}\n"
            "Выберите блок для редактирования:"
        )
        actions_keyboard = InlineKeyboardMarkup(inline_keyboard=[
            [InlineKeyboardButton(text="Название", callback_data=f"edit_title_{vacancy['_id']}")],
            [InlineKeyboardButton(text="Описание", callback_data=f"edit_description_{vacancy['_id']}")],
            [InlineKeyboardButton(text="Вопросы", callback_data=f"edit_questions_{vacancy['_id']}")],
            [InlineKeyboardButton(text="Доп. информация", callback_data=f"edit_additional_info_{vacancy['_id']}")],
            [InlineKeyboardButton(text="Удалить", callback_data=f"delete_{vacancy['_id']}")]
        ])
        await callback_query.message.answer(message_text, reply_markup=actions_keyboard)

@router.callback_query(lambda c: c.data.startswith("edit_title_"))
async def edit_vacancy_title_prompt(callback_query: types.CallbackQuery, state: FSMContext):
    vacancy_id = callback_query.data.split("_")[2]
    await state.update_data(vacancy_id=vacancy_id)
    await callback_query.message.answer("Введите новое название вакансии:")
    await state.set_state(VacancyManagementStates.edit_vacancy_title)
    await callback_query.answer()

@router.message(VacancyManagementStates.edit_vacancy_title)
async def edit_vacancy_title(message: types.Message, state: FSMContext):
    data = await state.get_data()
    vacancy_id = data.get("vacancy_id")
    new_title = message.text.strip()
    success = await update_vacancy(vacancy_id, title=new_title)
    if success:
        await message.answer(f"Название вакансии обновлено на '{new_title}'.")
        logger.info(f"Вакансия {vacancy_id} обновлена с новым названием '{new_title}'.")
    else:
        await message.answer("Ошибка при обновлении названия вакансии.")
        logger.error(f"Ошибка при обновлении названия вакансии {vacancy_id}.")
    await state.clear()

@router.callback_query(lambda c: c.data.startswith("edit_description_"))
async def edit_vacancy_description_prompt(callback_query: types.CallbackQuery, state: FSMContext):
    vacancy_id = callback_query.data.split("_")[2]
    await state.update_data(vacancy_id=vacancy_id)
    await callback_query.message.answer("Введите новое описание вакансии:")
    await state.set_state(VacancyManagementStates.edit_vacancy_description)
    await callback_query.answer()

@router.message(VacancyManagementStates.edit_vacancy_description)
async def edit_vacancy_description(message: types.Message, state: FSMContext):
    data = await state.get_data()
    vacancy_id = data.get("vacancy_id")
    new_description = message.text.strip()
    success = await update_vacancy(vacancy_id, description=new_description)
    if success:
        await message.answer("Описание вакансии обновлено.")
        logger.info(f"Вакансия {vacancy_id} обновлена с новым описанием.")
    else:
        await message.answer("Ошибка при обновлении описания вакансии.")
        logger.error(f"Ошибка при обновлении описания вакансии {vacancy_id}.")
    await state.clear()

@router.callback_query(lambda c: c.data.startswith("edit_questions_"))
async def edit_vacancy_questions_prompt(callback_query: types.CallbackQuery, state: FSMContext):
    vacancy_id = callback_query.data.split("_")[2]
    await state.update_data(vacancy_id=vacancy_id)
    await callback_query.message.answer("Введите новый вопрос или 'завершить', чтобы закончить:")
    await state.set_state(VacancyManagementStates.add_vacancy_question)
    await callback_query.answer()

@router.callback_query(lambda c: c.data.startswith("edit_additional_info_"))
async def edit_vacancy_additional_info_prompt(callback_query: types.CallbackQuery, state: FSMContext):
    vacancy_id = callback_query.data.split("_")[3]
    print(f"vacancy_id: {vacancy_id}")  # Отладочный вывод для проверки значения vacancy_id
    await state.update_data(vacancy_id=vacancy_id)
    await callback_query.message.answer("Введите новую дополнительную информацию вакансии:")
    await state.set_state(VacancyManagementStates.edit_vacancy_additional_info)
    await callback_query.answer()

@router.message(VacancyManagementStates.edit_vacancy_additional_info)
async def edit_vacancy_additional_info(message: types.Message, state: FSMContext):
    data = await state.get_data()
    vacancy_id = data.get("vacancy_id")
    additional_info = message.text.strip()
    success = await update_vacancy(vacancy_id, additional_info=additional_info)
    if success:
        await message.answer("Дополнительная информация вакансии обновлена.")
        logger.info(f"Вакансия {vacancy_id} обновлена с новой дополнительной информацией.")
    else:
        await message.answer("Ошибка при обновлении дополнительной информации вакансии.")
        logger.error(f"Ошибка при обновлении дополнительной информации вакансии {vacancy_id}.")
    await state.clear()

@router.callback_query(lambda c: c.data.startswith("delete_"))
async def delete_vacancy_confirm(callback_query: types.CallbackQuery):
    vacancy_id = callback_query.data.split("_")[1]
    success = await delete_vacancy(vacancy_id)
    if success:
        await callback_query.message.answer("Вакансия удалена.")
        logger.info(f"Вакансия {vacancy_id} удалена.")
    else:
        await callback_query.message.answer("Ошибка при удалении вакансии.")
    await callback_query.answer()

@router.callback_query(lambda c: c.data.startswith("send_additional_info_"))
async def send_additional_info(callback_query: types.CallbackQuery, state: FSMContext):
    data_parts = callback_query.data.split("_")
    print(f"Callback data received: {callback_query.data}")  # Отладочный вывод

    # Проверяем, что callback_data в правильном формате: send_additional_info_<user_id>_<vacancy_id>
    if len(data_parts) == 5:
        try:
            user_id = int(data_parts[3])      # Извлекаем ID кандидата
            vacancy_id = data_parts[4]        # Извлекаем ID вакансии (строка)
            print(f"Parsed user_id: {user_id}, vacancy_id: {vacancy_id}")  # Отладочный вывод
        except ValueError:
            await callback_query.answer("Ошибка: Некорректный формат ID пользователя или вакансии.")
            return
    else:
        await callback_query.answer("Ошибка: Неправильный формат callback_data.")
        return

    # Получаем дополнительную информацию по вакансии
    vacancy_data = await get_vacancy_by_id(vacancy_id)
    if not vacancy_data:
        await callback_query.message.answer("Ошибка: Вакансия не найдена.")
        return

    additional_info = vacancy_data.get("additional_info", "Дополнительная информация отсутствует.")

    # Отправляем дополнительную информацию кандидату
    await callback_query.bot.send_message(
        chat_id=user_id,
        text=f"📄 *Дополнительная информация по вакансии:*\n\n{additional_info}",
        parse_mode="Markdown"
    )

    # Уведомляем HR о том, что информация отправлена
    await callback_query.message.answer("Дополнительная информация отправлена кандидату.")
    await callback_query.answer()
