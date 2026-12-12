import logging
from datetime import datetime
from colorama import Fore, Style, init
from app.utils.constants import TIMEZONE
from app.db.database import system_logs_collection, sessions_collection

# Инициализация Colorama для Windows
init(autoreset=True)

# Настройка логгера
logging.basicConfig(
    format="%(asctime)s - %(levelname)s - %(message)s",
    level=logging.INFO
)
logger = logging.getLogger("LoggingService")

def colored_log(level, message):
    """
    Выводит лог-сообщение с цветом в зависимости от уровня.
    """
    color_map = {
        "INFO": Fore.GREEN,
        "WARNING": Fore.YELLOW,
        "ERROR": Fore.RED,
        "DEBUG": Fore.CYAN
    }
    color = color_map.get(level.upper(), Fore.WHITE)
    print(f"{color}{datetime.now(TIMEZONE).strftime('%Y-%m-%d %H:%M:%S')} - {level} - {message}{Style.RESET_ALL}")

def log_system_action(action, details=""):
    """
    Логирует системное действие как в базу данных, так и в консоль.
    """
    try:
        system_logs_collection.insert_one({
            "action": action,
            "details": details,
            "timestamp": datetime.now(TIMEZONE)
        })
        colored_log("INFO", f"Action logged: {action}, Details: {details}")
    except Exception as e:
        colored_log("ERROR", f"Ошибка при записи системного лога: {str(e)}")

def log_final_session_state(session_id, status, responsible="", increment_elements=False, increment_count=0):
    """
    Логирует финальное состояние сессии с обновлением в базе данных.
    """
    if not session_id:
        colored_log("WARNING", "Session ID отсутствует, логирование пропущено.")
        return

    try:
        update = {}
        if increment_elements:
            update["$inc"] = {"foundNumberOfElements": increment_count}
        if status:
            update.setdefault("$set", {})["status"] = status
        if responsible:
            update.setdefault("$set", {})["responsible"] = responsible
        if status in ["Done", "Error", "Stopped"]:
            update.setdefault("$set", {})["end_time"] = datetime.now(TIMEZONE)

        sessions_collection.update_one(
            {"session_id": session_id},
            update,
            upsert=True
        )
        colored_log("INFO", f"Session {session_id} updated with status '{status}'.")
    except Exception as e:
        colored_log("ERROR", f"Ошибка при записи состояния сессии {session_id}: {str(e)}")
