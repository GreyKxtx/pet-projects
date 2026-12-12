# src/utils/roles.py

HR_IDS = [363832661,792280460, 7456321369]  # Список ID HR-менеджеров 7124324628

def is_hr(user_id: int) -> bool:
    """Проверяем, является ли пользователь HR на основе его ID."""
    return user_id in HR_IDS
