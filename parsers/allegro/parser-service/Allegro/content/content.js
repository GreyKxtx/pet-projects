// content/content.js

(async () => {
    const url = location.href;

    // Если не на allegro.pl => ничего не делаем
    if (!url.includes('allegro.pl')) {
        console.log('[CONTENT] Not on allegro => skip');
        return;
    }

    // Если это главная страница (например, https://allegro.pl?session_id=...),
    // то ищем session_id и (только один раз) регистрируем сессию.
    if (url.startsWith('https://allegro.pl') && url.includes('session_id=')) {
        const sid = new URLSearchParams(window.location.search).get('session_id');
        if (sid) {
            console.log(`[CONTENT] Found session_id=${sid} => importing sessionManager`);
            const { registerSession, logEvent } = await import(
                chrome.runtime.getURL('content/sessionManager.js')
                );
            registerSession(sid);
            logEvent(`Session ID set => ${sid}`);
        }
    }

    // Если это страница продавца
    if (url.includes('uzytkownik')) {
        console.log('[CONTENT] Detected "uzytkownik" => import shopParser');
        const { scrapeShopPage } = await import(
            chrome.runtime.getURL('content/parser/shopParser.js')
            );
        scrapeShopPage();
    }
    // Если это страница товара
    else if (url.includes('oferta')) {
        console.log('[CONTENT] Detected "oferta" => import productParser');
        const { scrapeProductPage } = await import(
            chrome.runtime.getURL('content/parser/productParser.js')
            );
        scrapeProductPage();
    }
    else {
        console.log('[CONTENT] On Allegro, but no session_id check needed here, do nothing');
    }
})();
