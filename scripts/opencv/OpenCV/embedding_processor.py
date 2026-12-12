import logging
import os
import torch
from transformers import CLIPProcessor, CLIPModel
from typing import List
import numpy as np
from concurrent.futures import ThreadPoolExecutor



class EmbeddingProcessor:
    """
    Класс для обработки кадров и получения эмбеддингов с помощью модели CLIP.
    """
    def __init__(self, logger: logging.Logger, model_name: str = "openai/clip-vit-base-patch32", device: str = None):
        self.logger = logger
        # Определение типа устройства
        self.device = device or ('cuda' if torch.cuda.is_available() else 'cpu')
        self.model = CLIPModel.from_pretrained(model_name).to(self.device)
        self.processor = CLIPProcessor.from_pretrained(model_name)
        self.logger.info(f"Модель CLIP '{model_name}' загружена на устройство '{self.device}'.")

    def get_frame_embeddings(self, frames: List[np.ndarray]) -> np.ndarray:
        """
        Получает эмбеддинги для списка кадров.

        :param frames: Список кадров.
        :return: Массив эмбеддингов.
        """
        self.logger.info("Начало преобразования кадров в эмбеддинги.")
        embeddings = []
        max_batch_size = 128  # Максимальный размер батча
        batch_size = min(len(frames), max_batch_size)  # Определение размера батча

        def process_batch(batch_frames):
            self.logger.debug(f"Обработка батча из {len(batch_frames)} кадров.")
            inputs = self.processor(images=batch_frames, return_tensors="pt", padding=True).to(self.device)
            with torch.no_grad():
                device_type = self.device.split(':')[0]  # Получение типа устройства, например, 'cuda' или 'cpu'
                with torch.amp.autocast(device_type=device_type, dtype=torch.float16 if device_type == 'cuda' else torch.float32):  # Использование смешанной точности при необходимости
                    image_features = self.model.get_image_features(**inputs)
            if device_type == 'cuda':
                torch.cuda.empty_cache()  # Чистка GPU памяти только если используется CUDA
            return image_features.cpu().numpy()

        try:
            num_threads = max(1, os.cpu_count() // 2)  # Минимум 1 поток
            self.logger.info(f"Используется {num_threads} потоков для обработки эмбеддингов.")
            with ThreadPoolExecutor(max_workers=num_threads) as executor:
                futures = [executor.submit(process_batch, frames[i:i+batch_size]) for i in range(0, len(frames), batch_size)]
                for future in futures:
                    result = future.result()
                    embeddings.append(result)
                    self.logger.debug(f"Обработано {len(np.vstack(embeddings))} из {len(frames)} кадров.")
        except Exception as e:
            self.logger.error(f"Ошибка при получении эмбеддингов: {e}")
            raise

        embeddings = np.vstack(embeddings)
        self.logger.info("Преобразование кадров в эмбеддинги завершено.")
        return embeddings
