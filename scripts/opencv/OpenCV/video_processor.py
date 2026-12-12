import logging
from typing import Tuple, List
import cv2
import numpy as np
import os
from concurrent.futures import ThreadPoolExecutor, as_completed

class VideoProcessor:
    """
    Класс для обработки видео: извлечение и сохранение кадров, сохранение видеосегментов.
    """

    def __init__(self, logger: logging.Logger):
        self.logger = logger

    def extract_frames(self, video_path: str, frame_interval: int = 30) -> Tuple[List[np.ndarray], List[float]]:
        """
        Извлекает кадры из видео с заданным интервалом.
        """
        self.logger.info(f"Извлечение кадров из видео: {video_path}")
        frames = []
        timestamps = []

        try:
            cap = cv2.VideoCapture(video_path)
            if not cap.isOpened():
                self.logger.error(f"Не удалось открыть видеофайл: {video_path}")
                return frames, timestamps

            fps = cap.get(cv2.CAP_PROP_FPS)
            frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

            for start_frame in range(0, frame_count, frame_interval):
                cap.set(cv2.CAP_PROP_POS_FRAMES, start_frame)
                ret, frame = cap.read()
                if not ret:
                    print(f"Ошибка при чтении кадра {start_frame}. Пропуск.")
                    continue
                frame = self._preprocess_frame(frame)
                frames.append(frame)
                timestamps.append(start_frame / fps)

            cap.release()
            self.logger.info(f"Извлечено {len(frames)} кадров из {video_path}")

        except Exception as e:
            self.logger.error(f"Ошибка при извлечении кадров из {video_path}: {e}")

        return frames, timestamps

    def save_frame(self, frame: np.ndarray, timestamp: float, video_path: str, output_dir: str = "output_frames") -> str:
        """
        Сохраняет кадр как изображение.
        """
        frame = self._restore_frame(frame)

        # Получаем имя видеофайла без расширения
        video_name = os.path.basename(video_path)
        video_name_without_ext = os.path.splitext(video_name)[0]

        # Создаем папку для сохранения кадров
        video_dir = os.path.join(output_dir, video_name_without_ext)
        os.makedirs(video_dir, exist_ok=True)

        filename = f"frame_{self._format_timestamp(timestamp)}.jpg"
        output_path = os.path.join(video_dir, filename)

        try:
            if frame.size == 0:
                self.logger.warning(f"Кадр пустой, пропуск сохранения: {output_path}")
                return output_path
            success = cv2.imwrite(output_path, frame)
            if not success:
                self.logger.error(f"Не удалось сохранить кадр: {output_path}")
        except Exception as e:
            self.logger.error(f"Ошибка при сохранении кадра {output_path}: {e}")

        self.logger.debug(f"Сохранен кадр: {output_path}")
        return output_path

    def save_frames_in_parallel(self, frames: List[np.ndarray], timestamps: List[float], video_path: str,
                                output_dir: str = "output_frames"):
        """
        Сохраняет несколько кадров параллельно.
        """
        futures = []
        with ThreadPoolExecutor() as executor:
            for frame, timestamp in zip(frames, timestamps):
                futures.append(executor.submit(self.save_frame, frame, timestamp, video_path, output_dir))
            for future in as_completed(futures):
                try:
                    future.result()  # Ожидание завершения задачи
                except Exception as e:
                    self.logger.error(f"Ошибка при сохранении кадра: {e}")

    def save_video_segment(self, video_path: str, start_time: float, end_time: float,
                           output_dir: str = "output_videos") -> str:
        """
        Сохраняет сегмент видео между заданными временными метками.
        """
        video_name = os.path.basename(video_path)
        video_dir = os.path.join(output_dir, os.path.splitext(video_name)[0])
        os.makedirs(video_dir, exist_ok=True)

        cap = cv2.VideoCapture(video_path)
        if not cap.isOpened():
            self.logger.error(f"Не удалось открыть видеофайл: {video_path}")
            return ""

        fps = cap.get(cv2.CAP_PROP_FPS)
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

        output_format = 'mp4'
        fourcc = cv2.VideoWriter_fourcc(*'mp4v')

        filename = f"segment_{self._format_timestamp(start_time)}_to_{self._format_timestamp(end_time)}.{output_format}"
        output_path = os.path.join(video_dir, filename)

        try:
            out = cv2.VideoWriter(output_path, fourcc, fps, (width, height))
            if not out.isOpened():
                self.logger.error(f"Не удалось создать выходной файл: {output_path}")
                cap.release()
                return ""

            start_frame = int(start_time * fps)
            end_frame = int(end_time * fps)
            cap.set(cv2.CAP_PROP_POS_FRAMES, start_frame)

            frame_count = 0
            while cap.isOpened():
                current_frame = int(cap.get(cv2.CAP_PROP_POS_FRAMES))
                if current_frame > end_frame:
                    break
                ret, frame = cap.read()
                if not ret:
                    self.logger.warning(f"Не удалось прочитать кадр для записи на {current_frame} кадре")
                    break
                if frame is None:
                    self.logger.warning("Получен пустой кадр")
                    continue
                out.write(frame)
                frame_count += 1

            cap.release()
            out.release()

            if frame_count == 0:
                self.logger.error(f"Сохранение видео неудачно: не записано ни одного кадра.")
                os.remove(output_path)
            else:
                self.logger.info(f"Сохранен видеосегмент: {output_path}")
        except Exception as e:
            self.logger.error(f"Ошибка при сохранении видеосегмента {output_path}: {e}")
            cap.release()
            if out.isOpened():
                out.release()

        return output_path

    def get_video_length(self, video_path: str) -> float:
        """
        Получает длину видео в секундах.
        """
        try:
            cap = cv2.VideoCapture(video_path)
            if not cap.isOpened():
                self.logger.error(f"Не удалось открыть видеофайл: {video_path}")
                return 0.0
            fps = cap.get(cv2.CAP_PROP_FPS)
            total_frames = cap.get(cv2.CAP_PROP_FRAME_COUNT)
            cap.release()
            return total_frames / fps if fps else 0.0
        except Exception as e:
            self.logger.error(f"Ошибка при получении длины видео {video_path}: {e}")
            return 0.0

    def play_video_segment(self, video_path: str, start_time: float, end_time: float):
        """
        Проигрывает сегмент видео между заданными временными метками.
        """
        try:
            cap = cv2.VideoCapture(video_path)
            if not cap.isOpened():
                self.logger.error(f"Не удалось открыть видеофайл: {video_path}")
                return

            fps = cap.get(cv2.CAP_PROP_FPS)
            cap.set(cv2.CAP_PROP_POS_MSEC, start_time * 1000)

            self.logger.info(
                f"Воспроизведение видео с {self._format_timestamp(start_time)} до {self._format_timestamp(end_time)}")
            while cap.isOpened():
                current_time = cap.get(cv2.CAP_PROP_POS_MSEC) / 1000.0
                if current_time > end_time:
                    break
                ret, frame = cap.read()
                if not ret:
                    self.logger.warning(f"Не удалось прочитать кадр для воспроизведения на {current_time} секунд")
                    break
                if frame is None:
                    self.logger.warning("Получен пустой кадр")
                    continue
                cv2.imshow('Video Segment', frame)
                if cv2.waitKey(int(1000 / fps)) & 0xFF == ord('q'):
                    self.logger.info("Воспроизведение прервано пользователем.")
                    break

            cap.release()
            cv2.destroyAllWindows()
        except Exception as e:
            self.logger.error(f"Ошибка при воспроизведении видеосегмента {video_path}: {e}")

    @staticmethod
    def _format_timestamp(seconds: float) -> str:
        """
        Форматирует временную метку в строку.
        """
        hours = int(seconds // 3600)
        minutes = int((seconds % 3600) // 60)
        secs = seconds % 60
        return f"{hours:02d}-{minutes:02d}-{secs:06.3f}"

    def _preprocess_frame(self, frame: np.ndarray) -> np.ndarray:
        """
        Предобрабатывает кадр для улучшения качества.
        """
        try:
            if frame is None or frame.size == 0:
                self.logger.warning("Попытка предобработки пустого кадра")
                return frame

            # Перевод в цветовое пространство HSV
            frame_hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)

            # Коррекция освещения (уменьшение освещенности и увеличение контраста)
            frame_hsv[..., 2] = cv2.equalizeHist(frame_hsv[..., 2])

            # Перевод обратно в RGB
            frame_rgb = cv2.cvtColor(frame_hsv, cv2.COLOR_HSV2RGB)

            # Нормализация
            frame_rgb = cv2.normalize(frame_rgb, None, 0, 255, cv2.NORM_MINMAX)

            # Применение Gaussian Blur для уменьшения шума
            frame_blur = cv2.GaussianBlur(frame_rgb, (5, 5), 0)

            # Дополнительная фильтрация для повышения резкости (не обязательно)
            kernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])
            frame_sharp = cv2.filter2D(frame_blur, -1, kernel)

            return frame_sharp

        except Exception as e:
            self.logger.error(f"Ошибка при предобработке кадра: {e}")
            return frame

    def _restore_frame(self, frame: np.ndarray) -> np.ndarray:
        """
        Возвращает предобработанный кадр к его исходному состоянию.
        """
        try:
            if frame is None or frame.size == 0:
                self.logger.warning("Попытка восстановления пустого кадра")
                return frame
            frame = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)  # Возвращаем в BGR
            frame = cv2.normalize(frame, None, 0, 255, cv2.NORM_MINMAX)
            return frame
        except Exception as e:
            self.logger.error(f"Ошибка при восстановлении кадра: {e}")
            return frame
