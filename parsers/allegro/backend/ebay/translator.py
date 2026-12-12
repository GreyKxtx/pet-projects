import httpx
from bs4 import BeautifulSoup

def translate_to_english_via_google(text, source_lang='pl', target_lang='en'):
    """Перевод текста через Google Translate."""
    base_url = "https://translate.google.com/m"
    params = {
        "hl": "ru",          # Язык интерфейса
        "sl": source_lang,   # Исходный язык
        "tl": target_lang,   # Целевой язык
        "q": text            # Текст для перевода
    }
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36"
    }
    try:
        # Выполняем HTTP-запрос
        response = httpx.get(base_url, params=params, headers=headers)
        if response.status_code == 200:
            # Парсим HTML-ответ
            soup = BeautifulSoup(response.text, 'html.parser')

            # Ищем ссылку с параметром `q=` (которая содержит перевод)
            translated_link = soup.find("a", href=lambda href: href and "q=" in href and "tl=pl" in href)
            if translated_link:
                href = translated_link['href']  # Извлекаем значение href
                # Парсим перевод из параметра href
                translated_text = href.split('&q=')[1].split('&')[0]  # Берём значение после q=
                return translated_text.replace('%20', ' ')  # Декодируем пробелы
            else:
                return "Перевод не найден."
        else:
            return f"Ошибка HTTP-запроса: {response.status_code}"
    except Exception as e:
        return f"Ошибка при выполнении запроса: {e}"


# Пример использования
if __name__ == "__main__":
    keyword = "Tarcze hamulcowe"
    translated_keyword = translate_to_english_via_google(keyword)
    print(f"Переведённое ключевое слово: {translated_keyword}")
