from src.db.db import vacancies_collection
from bson.objectid import ObjectId

async def get_all_vacancies():
    vacancies_cursor = vacancies_collection.find()
    vacancies = []
    async for vacancy in vacancies_cursor:
        vacancies.append({
            '_id': str(vacancy['_id']),
            'title': vacancy['title'],
            'description': vacancy['description'],
            'questions': vacancy.get('questions', []),
            'additional_info': vacancy.get('additional_info', "")  # Добавляем additional_info
        })
    return vacancies

async def get_vacancy_by_title(title):
    vacancy = await vacancies_collection.find_one({"title": title})
    if vacancy:
        return {
            '_id': str(vacancy['_id']),
            'title': vacancy['title'],
            'description': vacancy['description'],
            'questions': vacancy.get('questions', []),
            'additional_info': vacancy.get('additional_info', "")  # Добавляем additional_info
        }
    return None

async def get_vacancy_by_id(vacancy_id):
    vacancy = await vacancies_collection.find_one({"_id": ObjectId(vacancy_id)})
    if vacancy:
        return {
            '_id': str(vacancy['_id']),
            'title': vacancy['title'],
            'description': vacancy['description'],
            'questions': vacancy.get('questions', []),
            'additional_info': vacancy.get('additional_info', "")  # Добавляем additional_info
        }
    return None

async def add_vacancy(title, description, questions=None, additional_info=""):
    """Добавить новую вакансию с полем additional_info."""
    print(f"add_vacancy called with: title={title}, description={description}, additional_info={additional_info}")
    if questions is None:
        questions = []

    vacancy_data = {
        "title": title,
        "description": description,
        "questions": questions,
        "additional_info": additional_info  # Инициализируем поле additional_info
    }
    result = await vacancies_collection.insert_one(vacancy_data)
    return str(result.inserted_id)  # Возвращаем ID добавленной вакансии


async def update_vacancy(vacancy_id, title=None, description=None, push_question=None, additional_info=None):
    """Обновить вакансию по ID."""
    update_fields = {}

    if title:
        update_fields["title"] = title
    if description:
        update_fields["description"] = description
    if additional_info:
        update_fields["additional_info"] = additional_info

    # Если нужно добавить вопрос в список вопросов
    update_operations = {"$set": update_fields}
    if push_question:
        update_operations["$push"] = {"questions": push_question}

    if update_operations:
        result = await vacancies_collection.update_one(
            {"_id": ObjectId(vacancy_id)},
            update_operations
        )
        return result.modified_count > 0  # True, если обновление произошло
    return False

async def delete_vacancy(vacancy_id):
    """Удалить вакансию по ID."""
    result = await vacancies_collection.delete_one({"_id": ObjectId(vacancy_id)})
    return result.deleted_count > 0  # True, если удаление произошло
