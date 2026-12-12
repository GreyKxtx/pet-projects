import hashlib
import os

import cv2
import numpy as np
from PyQt5.QtCore import QObject, pyqtSignal
from OpenCV.embedding_processor import EmbeddingProcessor
from OpenCV.faiss_searcher import FaissSearcher
from OpenCV.video_processor import VideoProcessor
from OpenCV.logger import Logger
from sklearn.cluster import DBSCAN
from concurrent.futures import ThreadPoolExecutor


class VideoSearcher(QObject):
    log_signal = pyqtSignal(str)

    def __init__(self, config: dict):
        super().__init__()
        self.logger = Logger.setup_logger()
        self.video_processor = VideoProcessor(self.logger)
        self.embedding_processor = EmbeddingProcessor(self.logger, config.get("model_name"))
        self.faiss_searcher = FaissSearcher(self.logger)
        self.frame_interval = config.get("frame_interval", 30)
        self.time_threshold = config.get("time_threshold", 8.0)
        self.max_segment_duration = config.get("max_segment_duration", 10.0)
        self.cluster_eps = config.get("cluster_eps", 8)
        self.saved_frame_hashes = set()

    def log_message(self, message):
        self.logger.debug(message)
        self.log_signal.emit(message)  # Отправляем сообщение через сигнал

    def _get_output_dir(self, main_video_path: str) -> str:
        """
        Генерирует путь к папке с результатами на основе имени основного видео.
        """
        video_filename = os.path.basename(main_video_path)
        video_name, _ = os.path.splitext(video_filename)
        output_dir = os.path.join(os.path.dirname(main_video_path), video_name)
        os.makedirs(output_dir, exist_ok=True)
        return output_dir

    def search_video_segment(self, segment_video_path: str, main_video_path: str):
        self.log_signal.emit("Поиск сегмента видео начался.")
        try:
            segment_frames, _ = self.video_processor.extract_frames(segment_video_path, self.frame_interval)
            if not segment_frames:
                self.logger.error("Не удалось извлечь кадры из видео с сегментом.")
                self.log_signal.emit("Не удалось извлечь кадры из видео с сегментом.")
                return
            self.logger.info("Извлечены кадры из видео с сегментом.")
            self.log_signal.emit("Извлечены кадры из видео с сегментом.")

            segment_embeddings = self.embedding_processor.get_frame_embeddings(segment_frames)

            main_frames, main_timestamps = self.video_processor.extract_frames(main_video_path, self.frame_interval)
            if not main_frames:
                self.logger.error("Не удалось извлечь кадры из основного видео.")
                self.log_signal.emit("Не удалось извлечь кадры из основного видео.")
                return
            self.logger.info("Извлечены кадры из основного видео.")
            self.log_signal.emit("Извлечены кадры из основного видео.")

            main_embeddings = self.embedding_processor.get_frame_embeddings(main_frames)

            self.faiss_searcher.build_index(main_embeddings)
            distances, indices = self.faiss_searcher.search(segment_embeddings)

            matched_timestamps = []
            unique_frames = []

            # Параллельная обработка найденных кадров
            with ThreadPoolExecutor() as executor:
                futures = [
                    executor.submit(self._process_matched_frame, idx, main_frames, main_timestamps, matched_timestamps,
                                    unique_frames) for idx_list in indices for idx in idx_list]
                for future in futures:
                    future.result()  # Ожидаем завершения всех задач

            # Сохранение уникальных кадров
            output_dir = self._get_output_dir(main_video_path)  # Генерация директории для сохранения кадров
            for frame, timestamp in unique_frames:
                self.video_processor.save_frame(frame, timestamp, output_dir)  # Передача video_path и output_dir

            if matched_timestamps:
                clusters = self._cluster_timestamps(matched_timestamps)
                if clusters:
                    best_cluster = max(clusters, key=len)
                    start_time = min(best_cluster)
                    end_time = max(best_cluster)
                    duration = end_time - start_time

                    self.logger.info(
                        f"Найден соответствующий сегмент: с {self._format_timestamp(start_time)} до {self._format_timestamp(end_time)}")
                    self.log_signal.emit(
                        f"Найден соответствующий сегмент: с {self._format_timestamp(start_time)} до {self._format_timestamp(end_time)}")
                    self.video_processor.save_video_segment(main_video_path, start_time, end_time)
                else:
                    self.logger.info("Соответствующие сегменты не найдены.")
                    self.log_signal.emit("Соответствующие сегменты не найдены.")
            else:
                self.logger.info("Соответствующие сегменты не найдены.")
                self.log_signal.emit("Соответствующие сегменты не найдены.")
        except Exception as e:
            self.logger.error(f"Ошибка при поиске сегмента видео: {e}")
            self.log_signal.emit(f"Ошибка при поиске сегмента видео: {e}")

    def _process_matched_frame(self, idx, main_frames, main_timestamps, matched_timestamps, unique_frames):
        try:
            timestamp = main_timestamps[idx]
            matched_timestamps.append(timestamp)
            frame = main_frames[idx]
            if self._is_unique_frame(frame):
                unique_frames.append((frame, timestamp))
        except Exception as e:
            self.logger.error(f"Ошибка при обработке кадра: {e}")

    def _cluster_timestamps(self, timestamps):
        try:
            timestamps = np.array(timestamps).reshape(-1, 1)
            clustering = DBSCAN(eps=self.cluster_eps, min_samples=2).fit(timestamps)
            clusters = [timestamps[clustering.labels_ == label].flatten() for label in set(clustering.labels_) if
                        label != -1]
            return clusters
        except Exception as e:
            self.logger.error(f"Ошибка при кластеризации временных меток: {e}")
            return []

    def _is_unique_frame(self, frame):
        try:
            frame_hash = self._get_image_hash(frame)
            if frame_hash in self.saved_frame_hashes:
                self.logger.debug(f"Кадр с хэшем {frame_hash} уже сохранен, пропуск.")
                return False
            self.saved_frame_hashes.add(frame_hash)
            self.logger.debug(f"Кадр с хэшем {frame_hash} сохранен.")
            return True
        except Exception as e:
            self.logger.error(f"Ошибка при проверке уникальности кадра: {e}")
            return False

    def _get_image_hash(self, image):
        try:
            _, buffer = cv2.imencode('.jpg', image)
            return hashlib.md5(buffer).hexdigest()
        except Exception as e:
            self.logger.error(f"Ошибка при получении хэша изображения: {e}")
            return ""

    @staticmethod
    def _format_timestamp(seconds: float) -> str:
        hours = int(seconds // 3600)
        minutes = int((seconds % 3600) // 60)
        secs = seconds % 60
        return f"{hours:02d}:{minutes:02d}:{secs:06.3f}"
