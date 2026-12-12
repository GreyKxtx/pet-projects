import os
import logging
from colorama import Fore, Style, init

# Настройки MongoDB из переменных окружения или значений по умолчанию
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/')
DB_NAME = os.getenv('DB_NAME', 'parserdb')

# Пути к Chrome и расширению
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
EXTENSION_PATH = os.path.abspath("../parser-service/allegro_extension")


# Цветовая карта для уровней логирования
COLOR_MAP = {
    "INFO": Fore.GREEN,
    "WARNING": Fore.YELLOW,
    "ERROR": Fore.RED,
    "DEBUG": Fore.CYAN
}

# Инициализация Colorama
init(autoreset=True)

class CustomFormatter(logging.Formatter):
    """
    Кастомный форматтер для цветного вывода логов.
    """
    def format(self, record):
        levelname = record.levelname
        color = COLOR_MAP.get(levelname, Fore.WHITE)
        record.msg = f"{color}{record.msg}{Style.RESET_ALL}"
        return super().format(record)

def configure_logging():
    """
    Настраивает кастомный логгер для Uvicorn и FastAPI.
    """
    # Настраиваем корневой логгер
    root_logger = logging.getLogger()
    root_logger.handlers.clear()
    handler = logging.StreamHandler()
    formatter = CustomFormatter("[%(asctime)s] [%(levelname)s] %(message)s", "%Y-%m-%d %H:%M:%S")
    handler.setFormatter(formatter)
    root_logger.addHandler(handler)
    root_logger.setLevel(logging.INFO)

    # Настраиваем Uvicorn Access логгер (HTTP-запросы)
    access_logger = logging.getLogger("uvicorn.access")
    access_logger.handlers.clear()
    access_logger.addHandler(handler)

    # Настраиваем Uvicorn Core логгер (внутренние сообщения)
    uvicorn_logger = logging.getLogger("uvicorn")
    uvicorn_logger.handlers.clear()
    uvicorn_logger.addHandler(handler)
