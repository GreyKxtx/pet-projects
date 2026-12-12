import logging
import faiss
import numpy as np
from typing import Tuple

class FaissSearcher:
    def __init__(self, logger: logging.Logger):
        self.logger = logger
        self.index = None

    def build_index(self, embeddings: np.ndarray):
        try:
            self.logger.info("Создание индекса FAISS.")
            dimension = embeddings.shape[1]
            self.index = faiss.IndexFlatL2(dimension)
            self.index.add(embeddings)
            self.logger.info(f"Индекс FAISS создан с размерностью {dimension}.")
        except Exception as e:
            self.logger.error(f"Ошибка при создании индекса FAISS: {e}")
            raise

    def search(self, query_embeddings: np.ndarray, top_k: int = 4) -> Tuple[np.ndarray, np.ndarray]:
        try:
            if self.index is None:
                self.logger.error("Индекс FAISS не создан. Сначала вызовите build_index().")
                return np.array([]), np.array([])

            self.logger.info(f"Начало поиска по индексу FAISS с top_k={top_k}.")
            distances, indices = self.index.search(query_embeddings, top_k)
            self.logger.info("Поиск по индексу FAISS завершен.")
            return distances, indices
        except Exception as e:
            self.logger.error(f"Ошибка при поиске в индексе FAISS: {e}")
            raise
