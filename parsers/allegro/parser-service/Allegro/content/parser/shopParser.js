// content/shopParser.js

/**
 * Главная функция: вызывается, если мы на странице продавца ("uzytkownik").
 * Собирает информацию о продавце (sellerName, sellerLink, товары и т. д.),
 * отправляет их в background (sendDataToServer),
 * и НЕ вызывает page_scraped — пусть background сам решает, когда страница завершена.
 */
export async function scrapeShopPage() {
    logEvent('Detected shop page => calling scrapeShopPage()');

    const sellerName = await getSellerName();
    const sellerLink = await getSellerLink();
    const sellerType = getSellerType();
    const totalPages = getTotalPages();
    const localProducts = getProductLinks();
    const productsCount = localProducts.length;

    logEvent(
        `scrapeShopPage => Found seller=${sellerName}, link=${sellerLink}, ` +
        `pages=${totalPages}, products=${productsCount}`
    );

    // Проверка на валидность ссылки
    if (!sellerLink || sellerLink === 'Seller link not found') {
        logEvent('No valid sellerLink => cannot proceed');
        sendMessage({ action: 'parsing_error', message: 'Seller link not found.' });
        return;
    }

    // Если у продавца 0 товаров — всё равно отправляем seller, пусть background решает
    if (productsCount === 0) {
        logEvent('No products => sending empty seller');
        sendDataToServer({
            dataType: 'seller',
            sellerName,
            sellerLink,
            sellerType,
            totalPages,
            products: []
        });
        return;
    }

    // Отправляем продавца и его товары в background
    logEvent(
        `Sending seller => name=${sellerName}, totalPages=${totalPages}, count=${productsCount}`
    );
    sendDataToServer({
        dataType: 'seller',
        sellerName,
        sellerLink,
        sellerType,
        totalPages,
        products: localProducts
    });

    logEvent('scrapeShopPage => done => background handles next steps');
}

// ------------------------------------------------
// Функции парсинга данных со страницы
// ------------------------------------------------
function getSellerType() {
    const el = document.querySelector(
        'span.m3h2_8.mpof_vs.msa3_z4.mp0t_0a.mgmw_wo.mli8_k4.mgn2_13.mqu1_16'
    );
    return el ? el.textContent.trim() : 'Seller type not determined';
}

function getSellerName() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const el = document.querySelector(
                'a[itemprop="item"][href*="/uzytkownik/"] span[itemprop="name"]'
            );
            resolve(el ? el.textContent.trim() : 'Seller name not found');
        }, 2000);
    });
}

function getSellerLink() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const el = document.querySelector(
                'a[itemprop="item"][href*="/uzytkownik/"]'
            );
            resolve(el ? el.href : 'Seller link not found');
        }, 2000);
    });
}

function getTotalPages() {
    const el = document.querySelector('span._1h7wt.mgmw_wo.mh36_8.mvrt_8');
    return el ? parseInt(el.textContent.trim(), 10) : 1;
}

function getProductLinks() {
    const els = document.querySelectorAll(
        'a.mgn2_14.mp0t_0a.mgmw_wo.mj9z_5r.mli8_k4.mqen_m6.' +
        'l1qs9.l1jot.meqh_en.mpof_z0.mqu1_16.m6ax_n4._1e32a_f18Kx'
    );
    return [...els].map((el) => el.href);
}

// ------------------------------------------------
// Вспомогательные функции
// ------------------------------------------------
function sendMessage(msg, cb) {
    chrome.runtime.sendMessage(msg, cb);
}

function sendDataToServer(data) {
    chrome.runtime.sendMessage({ action: 'sendData', data }, () => {});
}

function logEvent(msg) {
    console.log(`[logEvent] => ${msg}`);
    chrome.runtime.sendMessage({ action: 'logEvent', message: msg }, () => {});
}
