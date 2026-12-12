import logging
import colorlog


class Logger:
    """
    Класс для настройки и предоставления логгера.
    """
    @staticmethod
    def setup_logger(name: str = "VideoSearcher", level: int = logging.DEBUG) -> logging.Logger:
        logger = logging.getLogger(name)
        logger.setLevel(level)

        console_handler = logging.StreamHandler()
        log_format = "%(log_color)s%(asctime)s - %(levelname)s - %(message)s"
        color_formatter = colorlog.ColoredFormatter(
            log_format,
            datefmt="%Y-%m-%d %H:%M:%S",
            reset=True,
            log_colors={
                'DEBUG': 'cyan',
                'INFO': 'green',
                'WARNING': 'yellow',
                'ERROR': 'red',
                'CRITICAL': 'red,bold',
            }
        )
        console_handler.setFormatter(color_formatter)
        if not logger.handlers:
            logger.addHandler(console_handler)
        return logger