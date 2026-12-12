import logging
import colorlog

def setup_logger():
    """Настройка логгера с цветным выводом."""
    logger = logging.getLogger("bot_logger")

    # Проверяем, есть ли уже обработчики для логгера
    if not logger.handlers:
        # Форматтер для цветного логирования
        log_format = (
            "%(log_color)s[%(asctime)s] [%(levelname)s] - %(message)s (%(filename)s:%(lineno)d)"
        )

        # Настройка обработчика вывода на консоль
        handler = colorlog.StreamHandler()
        handler.setFormatter(colorlog.ColoredFormatter(log_format))

        # Применяем обработчик только если его еще нет
        logger.addHandler(handler)
        logger.setLevel(logging.INFO)

    return logger
