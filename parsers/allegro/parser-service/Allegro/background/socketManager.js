// background/socketManager.js
import '../libs/socket.io.min.js';

let socket = null;
let currentSessionId = null;
let onStartParsingCallback = null;

/**
 * Инициализация сокета под заданный sessionId.
 */
export function initSocket(sessionId, onStartParsing) {
    if (!sessionId) {
        console.warn('[socketManager] initSocket => NO sessionId => cannot init socket');
        return;
    }

    currentSessionId = sessionId;
    onStartParsingCallback = onStartParsing;

    console.log('[socketManager] initSocket => sid=', currentSessionId);

    // === Создаём подключение к Socket.IO-серверу ===
    socket = io('http://localhost:5000', {
        path: '/socket.io',
        transports: ['websocket']
    });

    socket.on('connect', () => {
        console.log('[SOCKET] connect => register()');
        socket.emit('register', { session_id: currentSessionId });
    });

    socket.on('registered', (data) => {
        console.log('[SOCKET] registered =>', data);
        socket.emit('extension_ready', { session_id: currentSessionId });
    });

    socket.on('start_parsing', (data) => {
        console.log('[socketManager] Received start_parsing => data=', data);
        if (onStartParsingCallback) {
            // Проверяем, пришли ли поля. Если не пришли — берём дефолты.
            const link = data.link || '';
            const currentPage = (typeof data.currentPage === 'number') ? data.currentPage : 1;
            const productIndex = (typeof data.productIndex === 'number') ? data.productIndex : 0;
            const totalPages = (typeof data.totalPages === 'number') ? data.totalPages : 1;

            onStartParsingCallback({
                link,
                currentPage,
                productIndex,
                totalPages
            });
        }
    });

    socket.on('error', (data) => {
        console.error('[SOCKET] error =>', data);
        stopParsing('Socket error => ' + data.message);
    });

    socket.on('disconnect', (reason) => {
        console.warn('[SOCKET] disconnect => reason=', reason);
    });
}

/**
 * Универсальный метод отправки данных на сервер.
 */
export function sendDataToServer(payload) {
    if (socket && socket.connected) {
        console.log('[socketManager] sendDataToServer => dataType:', payload.dataType, '| payload=', payload);
        socket.emit('send_data', {
            session_id: currentSessionId,
            ...payload
        });
    } else {
        console.warn('[socketManager] sendDataToServer => socket not connected => cannot emit =>', payload);
    }
}

/**
 * Остановка парсинга => отправка "parsing_stopped" на сервер, отключение сокета.
 */
export function stopParsing(reason) {
    console.warn('[socketManager] stopParsing => reason=', reason);

    if (socket && socket.connected) {
        console.log('[socketManager] stopParsing => emit parsing_stopped =>', reason);
        socket.emit('send_data', {
            session_id: currentSessionId,
            dataType: 'parsing_stopped',
            message: reason
        });
    } else {
        console.warn('[socketManager] stopParsing => socket not connected => cannot emit');
    }

    cleanup();
}

/**
 * Закрывает текущее подключение и сбрасывает состояние.
 */
function cleanup() {
    console.log('[socketManager] cleanup => start => closing socket');
    if (socket) {
        socket.disconnect();
        socket = null;
    }
    currentSessionId = null;
    onStartParsingCallback = null;
    console.log('[socketManager] cleanup => done');
}
