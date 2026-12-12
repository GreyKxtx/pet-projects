# app/services/browser_service.py

import os
import subprocess
import threading
from app.services.session_service import get_session, update_session_status, delete_session
from app.services.logging_service import log_final_session_state
from app.utils.constants import TIMEZONE
from datetime import datetime
from config import CHROME_PATH, EXTENSION_PATH, SERVER_URL
import requests
import json

def launch_chrome_with_extension(link, session_id):
    try:
        # Добавляем session_id к URL
        if '?' in link:
            link_with_session = f"{link}&session_id={session_id}"
        else:
            link_with_session = f"{link}?session_id={session_id}"

        # Общий профиль для всех сессий
        profile_dir = os.path.abspath("chrome_profiles/52142c412c4")  # Используем один общий профиль
        os.makedirs(profile_dir, exist_ok=True)  # Создаём директорию, если её ещё нет

        # Команда для запуска Chrome
        command = [
            CHROME_PATH,
            f'--disable-extensions-except={EXTENSION_PATH}',
            f'--load-extension={EXTENSION_PATH}',
            '--new-window',
            '--no-first-run',
            link_with_session,
            '--user-data-dir=' + profile_dir  # Используем общий профиль
        ]

        print(f"Запуск Chrome командой: {' '.join(command)}")

        # Запускаем процесс Chrome
        process = subprocess.Popen(command)
        print(f"Chrome процесс запущен. PID: {process.pid}")

        # Сохраняем процесс в сессии
        session = get_session(session_id)
        if session:
            session['process'] = process

    except Exception as e:
        print(f"Ошибка при запуске Chrome: {str(e)}")
        update_session_status(session_id, "Error")



def start_parser_thread(link, session_id):
    parser_thread = threading.Thread(target=launch_chrome_with_extension, args=(link, session_id))
    parser_thread.start()

def stop_parser_for_session(session_id):
    session = get_session(session_id)
    if not session:
        print(f"Сессия {session_id} не найдена при попытке остановки.")
        update_session_status(session_id, "Stopped")
        return

    process = session.get('process')
    if process and process.poll() is None:
        try:
            process.terminate()
            process.wait(timeout=10)
            update_session_status(session_id, "Stopped")
        except subprocess.TimeoutExpired:
            process.kill()
            update_session_status(session_id, "Stopped")
    delete_session(session_id)
    print(f"Сессия {session_id} удалена после завершения.")
