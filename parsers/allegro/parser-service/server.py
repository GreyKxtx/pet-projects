import os
import subprocess
import threading
from typing import Optional
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
EXTENSION_PATH = os.path.join(BASE_DIR, "Allegro")
PROFILE_DIR = os.path.join(BASE_DIR, "52142c412c4")

sessions = {}
sessions_lock = threading.Lock()

class StartRequest(BaseModel):
    session_id: str
    link: Optional[str] = None

class StopRequest(BaseModel):
    session_id: str

def launch_chrome_allegro(session_id: str):
    process = None
    try:
        os.makedirs(PROFILE_DIR, exist_ok=True)
        chrome_url = f"https://allegro.pl?session_id={session_id}"
        command = [
            CHROME_PATH,
            f'--disable-extensions-except={EXTENSION_PATH}',
            f'--load-extension={EXTENSION_PATH}',
            '--new-window',
            '--no-first-run',
            f'--user-data-dir={PROFILE_DIR}',
            chrome_url
        ]
        print(f"[launch_chrome_allegro] Starting Chrome (session_id={session_id}):")
        print(" ".join(command))
        process = subprocess.Popen(command)
        print(f"[launch_chrome_allegro] Chrome started. PID={process.pid}")
        with sessions_lock:
            sessions[session_id] = process
    except Exception as e:
        print(f"[launch_chrome_allegro] Error launching Chrome: {e}")
        if process and process.poll() is None:
            process.terminate()

def stop_chrome(session_id: str) -> bool:
    with sessions_lock:
        proc = sessions.get(session_id)
        if not proc:
            print(f"[stop_chrome] Session {session_id} not found.")
            return False
        try:
            if proc.poll() is None:
                proc.terminate()
                proc.wait(timeout=10)
        except subprocess.TimeoutExpired:
            proc.kill()
        del sessions[session_id]
        return True

@app.post("/start")
def start(req: StartRequest):
    if not req.session_id:
        raise HTTPException(status_code=400, detail="session_id is required")
    thread = threading.Thread(target=launch_chrome_allegro, args=(req.session_id,))
    thread.start()
    return {"status": "In Progress", "session_id": req.session_id}

@app.post("/stop")
def stop(req: StopRequest):
    if not req.session_id:
        raise HTTPException(status_code=400, detail="session_id is required")
    ok = stop_chrome(req.session_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Session not found or already stopped")
    return {"status": "Stopped", "session_id": req.session_id}
