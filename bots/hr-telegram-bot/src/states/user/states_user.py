# src/states/user/states_user.py

from aiogram.fsm.state import StatesGroup, State

class Questionnaire(StatesGroup):
    first_name = State()
    age = State()
    vacancy_source = State()
    country = State()
    vacancy_questions = State()
    additional_comments = State()
    confirm = State()

class VacancyQuestions(StatesGroup):
    waiting_for_response = State()
