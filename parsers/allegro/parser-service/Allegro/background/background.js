// background/background.js
import { initSocket, sendDataToServer } from './socketManager.js';
import {
    handleStartParsing,
    handleSellerData,
    handleProductData,
    handleProductParsed,
    handleRequestNextLink,
    handlePageScraped
} from './parsingManager.js';

chrome.runtime.onInstalled.addListener(() => {
    console.log('[BG] Installed => extension ready');
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('[BG] onMessage =>', message.action);

    if (message.action === 'register') {
        const sessionId = message.session_id || '';
        console.log('[BG] register => set currentSessionId=', sessionId);

        // Инициализируем сокет
        initSocket(sessionId, handleStartParsing);

        sendResponse({ status: 'registered' });
        return true;
    }

    else if (message.action === 'logEvent') {
        console.log('[BG] logEvent => message:', message.message);
        // Можно слать на сервер как лог:
        // sendDataToServer({ dataType: 'log', message: message.message });
        sendResponse({ status: 'logged' });
        return true;
    }

    else if (message.action === 'sendData') {
        const data = message.data || {};
        console.log('[BG] sendData => dataType=', data.dataType);

        if (data.dataType === 'seller') {
            // Локальная обработка
            handleSellerData(data);

            // Если хотите, можете (дополнительно) послать на сервер
            // Но "parsingManager" уже вызывает sendDataToServer(...) сам
            // Обычно двойной вызов не нужен, но если хотите — можно оставить:
            console.log('[BG] => about to sendDataToServer(seller) with =>', data);
            sendDataToServer({
                dataType: 'seller',
                ...data
            });
            sendResponse({ status: 'seller_ok' });

        } else if (data.dataType === 'product') {
            // Локальная обработка (не трогаем currentPage/productIndex)
            handleProductData(data);

            // Отправляем на сервер (если надо)
            console.log('[BG] => about to sendDataToServer(product) with =>', data);
            sendDataToServer({
                dataType: 'product',
                ...data
            });
            sendResponse({ status: 'product_ok' });

        } else {
            console.warn('[BG] sendData => unknown dataType =>', data.dataType);
            sendResponse({ status: 'unknown_dataType' });
        }
        return true;
    }

    else if (message.action === 'product_parsed') {
        console.log('[BG] product_parsed => data=', message.data, 'tabId=', sender.tab?.id);

        // Локальная обработка: handleProductParsed(...) увеличит productIndex
        // и вызовет sendSellerState()
        handleProductParsed(message.data, sender.tab?.id);

        // В данном случае, "продукт" без currentPage/index на сервер не страшно
        // можно при желании убрать вовсе:
        console.log('[BG] => about to sendDataToServer(product) with =>', message.data);
        sendDataToServer({
            dataType: 'product',
            ...message.data
        });

        sendResponse({ status: 'ok' });
        return true;
    }

    else if (message.action === 'requestNextLink') {
        const resp = handleRequestNextLink();
        sendResponse(resp);
        return true;
    }

    else if (message.action === 'page_scraped') {
        handlePageScraped(sender.tab);
        sendResponse({ status: 'page_scraped_ack' });
        return true;
    }

    // Иначе
    sendResponse({ status: 'unknown_action' });
    return true;
});
