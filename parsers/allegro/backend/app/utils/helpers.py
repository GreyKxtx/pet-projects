# app/utils/helpers.py

from datetime import datetime


def format_datetime(dt):
    if not dt:
        return ""
    return dt.isoformat()  # Возвращает строку в формате ISO 8601, например, "2024-11-24T02:15:44"

