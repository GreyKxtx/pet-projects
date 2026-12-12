from aiogram.fsm.state import StatesGroup, State

class CandidateResponseState(StatesGroup):
    waiting_for_response = State()

class HRQuestions(StatesGroup):
    select_candidate = State()
    ask_question = State()

# Новые состояния для управления вакансиями
class VacancyManagementStates(StatesGroup):
    add_vacancy_title = State()
    add_vacancy_description = State()
    add_vacancy_question = State()
    additional_info = State()  # для добавления дополнительной информации при создании вакансии
    finish_adding_questions = State()

    edit_vacancy_title = State()
    edit_vacancy_description = State()
    edit_vacancy_additional_info = State()  # для редактирования дополнительной информации
