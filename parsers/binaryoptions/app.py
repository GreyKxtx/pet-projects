import os
from flask import Flask, redirect, request, jsonify, render_template, session
import requests
import json
import asyncio
import websockets

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'dev-secret-change-me')  # Необходимо для работы с сессиями

CLIENT_ID = '63397'
CLIENT_SECRET = os.environ.get('DERIV_CLIENT_SECRET', '')
REDIRECT_URI = 'http://localhost:5000/redirect'
AUTHORIZATION_URL = 'https://oauth.deriv.com/oauth2/authorize'
TOKEN_URL = 'https://oauth.deriv.com/oauth2/token'
API_URL = 'https://api.deriv.com/v3'
WEBSOCKET_URL = 'wss://ws.binaryws.com/websockets/v3?app_id=63397'

async def get_balance(token):
    async with websockets.connect(WEBSOCKET_URL) as websocket:
        # Отправляем запрос на авторизацию
        auth_request = {
            "authorize": token
        }
        await websocket.send(json.dumps(auth_request))
        await websocket.recv()  # Дождитесь подтверждения авторизации

        # Запрос баланса
        balance_request = {
            "balance": 1
        }
        await websocket.send(json.dumps(balance_request))
        balance_response = await websocket.recv()
        return json.loads(balance_response)

@app.route('/')
def home():
    username = session.get('username', 'Гость')
    balance = session.get('balance', '0')
    return render_template('index.html', username=username, balance=balance)

@app.route('/login')
def login():
    return redirect(f"{AUTHORIZATION_URL}?app_id={CLIENT_ID}&redirect_uri={REDIRECT_URI}")

@app.route('/redirect')
def redirect_uri():
    params = request.args.to_dict()

    accounts = []

    for key, value in params.items():
        if key.startswith('acct'):
            index = key[len('acct'):]
            token_key = f'token{index}'
            cur_key = f'cur{index}'

            if token_key in params:
                account_info = {
                    'account': value,
                    'token': params[token_key],
                    'currency': params.get(cur_key, 'unknown')
                }
                accounts.append(account_info)

    if accounts:
        session['accounts'] = accounts
        session['username'] = accounts[0]['account']
        session['token'] = accounts[0]['token']

        # Запрос баланса через WebSocket
        try:
            loop = asyncio.new_event_loop()
            asyncio.set_event_loop(loop)
            balance_data = loop.run_until_complete(get_balance(session['token']))
            balance = balance_data.get('balance', '0')
            session['balance'] = balance
        except Exception as e:
            print(f"Error: {e}")
            session['balance'] = 'Error'

    return redirect('/')

@app.route('/api/user-info')
def user_info():
    if 'username' in session and 'balance' in session:
        username = session['username']
        balance = session['balance']
        return jsonify({'username': username, 'balance': balance})
    return jsonify({'username': 'Not logged in', 'balance': '0'})


@app.route('/logout')
def logout():
    # Очистить данные сессии
    session.pop('username', None)
    session.pop('balance', None)
    session.pop('token', None)
    session.pop('accounts', None)
    
    # Перенаправить пользователя на страницу входа или домашнюю страницу
    return redirect('/')


if __name__ == '__main__':
    app.run(debug=True)
