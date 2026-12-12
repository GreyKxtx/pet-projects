import os
import sys
import logging
from PyQt5.QtCore import QThread, pyqtSignal, Qt
from PyQt5.QtGui import QColor
from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QVBoxLayout, QLabel, QPushButton, QFileDialog,
                             QTextEdit, QFrame, QSizePolicy, QGraphicsDropShadowEffect)

from OpenCV.video_searcher import VideoSearcher  # Убедитесь, что этот импорт корректен

logging.basicConfig(level=logging.DEBUG)

class WorkerThread(QThread):
    log_signal = pyqtSignal(str)

    def __init__(self, segment_video_path, main_video_paths, config):
        super().__init__()
        self.segment_video_path = segment_video_path
        self.main_video_paths = main_video_paths  # Это теперь список
        self.config = config

    def run(self):
        try:
            logging.debug("WorkerThread started")
            searcher = VideoSearcher(self.config)
            searcher.log_signal.connect(self.log_signal.emit)
            for main_video_path in self.main_video_paths:
                searcher.search_video_segment(self.segment_video_path, main_video_path)
        except Exception as e:
            logging.error(f"Error in WorkerThread: {e}")
            self.log_signal.emit(f"Ошибка: {e}")

class MainScreen(QMainWindow):
    def __init__(self):
        super().__init__()
        self.create_main_screen()
        self.main_video_paths = []  # Инициализируем как список
        self.search_video_path = None
        self.config = {
            "model_name": "openai/clip-vit-base-patch32",
            "frame_interval": 30,
            "time_threshold": 8.0,
            "max_segment_duration": 10.0,
            "cluster_eps": 8
        }

    def create_main_screen(self):
        main_widget = QWidget()
        main_layout = QVBoxLayout(main_widget)  # Используем вертикальный макет

        # Установка фона для основного виджета
        main_widget.setStyleSheet("background-color: #131722;")

        # Центральный блок
        center_frame = QFrame()
        center_layout = QVBoxLayout()
        center_layout.setAlignment(Qt.AlignCenter)
        center_layout.setSpacing(15)
        center_frame.setLayout(center_layout)

        center_frame.setMinimumSize(600, 400)
        center_frame.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Expanding)
        center_frame.setStyleSheet("background-color: #32366A; border-radius: 10px;")

        welcome_label = QLabel("Video Processing")
        welcome_label.setStyleSheet("color: #FFFFFF; font-size: 32px; font-weight: bold;")
        center_layout.addWidget(welcome_label)

        self.select_main_video_button = QPushButton("Select Main Videos")
        self.select_main_video_button.setStyleSheet(
            "color: #FFFFFF; background-color: #3A3E73; padding: 10px; border-radius: 5px; font-size: 18px;")
        self.select_main_video_button.clicked.connect(self.select_main_video)
        center_layout.addWidget(self.select_main_video_button)

        self.main_video_label = QLabel("Main Videos: Not Selected")
        self.main_video_label.setStyleSheet("color: #FFFFFF; font-size: 16px;")
        center_layout.addWidget(self.main_video_label)

        self.select_search_video_button = QPushButton("Select Search Video")
        self.select_search_video_button.setStyleSheet(
            "color: #FFFFFF; background-color: #3A3E73; padding: 10px; border-radius: 5px; font-size: 18px;")
        self.select_search_video_button.clicked.connect(self.select_search_video)
        center_layout.addWidget(self.select_search_video_button)

        self.search_video_label = QLabel("Search Video: Not Selected")
        self.search_video_label.setStyleSheet("color: #FFFFFF; font-size: 16px;")
        center_layout.addWidget(self.search_video_label)

        self.start_search_button = QPushButton("Start Search")
        self.start_search_button.setStyleSheet(
            "color: #FFFFFF; background-color: #FF6347; padding: 12px; border-radius: 5px; font-size: 18px;")
        self.start_search_button.clicked.connect(self.start_search)
        center_layout.addWidget(self.start_search_button)

        main_layout.addWidget(center_frame)

        # Консоль внизу
        self.console_output = QTextEdit()
        self.console_output.setStyleSheet("""
            background-color: #202346; 
            color: #FFFFFF; 
            border-radius: 10px; 
            border: 1px solid #3A3E73;
            padding: 10px;
            font-family: 'Courier New', Courier, monospace; 
            font-size: 14px; 
        """)
        self.console_output.setFixedHeight(250)
        self.console_output.setReadOnly(True)

        shadow_effect = QGraphicsDropShadowEffect()
        shadow_effect.setBlurRadius(10)
        shadow_effect.setXOffset(2)
        shadow_effect.setYOffset(2)
        shadow_effect.setColor(QColor(0, 0, 0, 160))
        self.console_output.setGraphicsEffect(shadow_effect)

        main_layout.addWidget(self.console_output)

        self.setCentralWidget(main_widget)

    def select_main_video(self):
        file_paths, _ = QFileDialog.getOpenFileNames(self, "Select Main Videos", "", "Videos (*.mp4 *.avi *.mov)")
        if file_paths:
            self.main_video_paths = file_paths
            video_names = [os.path.basename(path) for path in file_paths]
            self.main_video_label.setText(f"Main Videos: {', '.join(video_names)}")
        else:
            self.append_log("Не выбрано ни одного видеофайла.")

    def select_search_video(self):
        file_path, _ = QFileDialog.getOpenFileName(self, "Select Search Video", "", "Videos (*.mp4 *.avi *.mov)")
        if file_path:
            self.search_video_path = file_path
            self.search_video_label.setText(f"Search Video: {file_path.split('/')[-1]}")

    def start_search(self):
        if self.main_video_paths and self.search_video_path:
            self.append_log(f"Запуск поиска: {self.search_video_path} в {', '.join([os.path.basename(path) for path in self.main_video_paths])}")
            self.worker = WorkerThread(self.search_video_path, self.main_video_paths, self.config)
            self.worker.log_signal.connect(self.append_log)  # Подключаем сигнал
            self.worker.start()
        else:
            self.append_log("Пожалуйста, выберите как минимум одно основное видео и одно видео для поиска.")

    def append_log(self, message):
        self.console_output.append(message)

def main():
    app = QApplication(sys.argv)
    main_screen = MainScreen()
    main_screen.setWindowTitle("Video Processing Application")
    main_screen.resize(1200, 800)
    main_screen.show()
    sys.exit(app.exec_())

if __name__ == "__main__":
    main()
