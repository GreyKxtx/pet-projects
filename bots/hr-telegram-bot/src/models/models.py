from pydantic import BaseModel

class Vacancy(BaseModel):
    id: str
    title: str
    description: str

class Questionnaire(BaseModel):
    user_id: int
    first_name: str
    last_name: str
    contact_info: str
    experience: str
    vacancy_source: str
    additional_comments: str
