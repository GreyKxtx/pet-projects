# src/filters/is_hr_filter.py

from aiogram.filters import BaseFilter
from aiogram.types import Message
from src.utils.roles import is_hr

class IsHRFilter(BaseFilter):
    async def __call__(self, message: Message) -> bool:
        return is_hr(message.from_user.id)
