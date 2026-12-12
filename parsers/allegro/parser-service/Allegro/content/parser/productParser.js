// content/parser/productParser.js

// Глобальные задержки (в миллисекундах)
const DELAYS = {
    PAGE_OPEN: 5000,       // 5 секунд после открытия страницы (имитация загрузки)
    DOM_LOAD: 2000,        // 2 секунды для загрузки DOM
    BEFORE_SEND: 3000      // 3 секунды перед отправкой сообщения (имитация проверки)
};

export async function scrapeProductPage() {
    const url = window.location.href;
    logEvent(`scrapeProductPage => start => url=${url}`);

    try {
        // Имитация загрузки страницы человеком
        await delay(DELAYS.PAGE_OPEN);
        logEvent(`Page opened, waited ${DELAYS.PAGE_OPEN}ms`);

        const productLink = url;
        const productData = await loadProductPage(productLink);

        // Ожидание загрузки DOM (замена оригинального await delay(2000))
        await delay(DELAYS.DOM_LOAD);
        logEvent(`DOM loaded, waited ${DELAYS.DOM_LOAD}ms`);

        const shippingPrice = await parseShippingNaAdres();
        if (shippingPrice != null) {
            productData.shippingPriceNaAdres = shippingPrice;
        }

        // Имитация проверки данных человеком
        logEvent(`Parsing done, waiting ${DELAYS.BEFORE_SEND}ms before sending`);
        await delay(DELAYS.BEFORE_SEND);

        // Сообщаем background, что товар спарсили
        sendMessage({ action: 'product_parsed', data: productData });

    } catch (err) {
        console.error('[scrapeProductPage] => error =>', err);
        logEvent(`scrapeProductPage => error => ${err.message}`);
        sendMessage({ action: 'parsing_error', message: err.message });

    } finally {
        // Пусть background сам закрывает вкладку
        logEvent('Product script done => let background close this tab');
    }
}

async function loadProductPage(link, retry = 0) {
    const MAX = 5;
    const BASE = 9000;

    try {
        logEvent(`Loading product => ${link}`);
        const resp = await fetch(link);

        if (resp.status === 429) {
            if (retry < MAX) {
                const waitMs = BASE * Math.pow(2, retry);
                logEvent(`429 => wait ${waitMs}ms => attempt=${retry + 1}`);
                await delay(waitMs);
                return loadProductPage(link, retry + 1);
            } else {
                throw new Error('HTTP 429 => max retries reached');
            }
        }

        if (!resp.ok) {
            throw new Error(`HTTP error => ${resp.status}`);
        }

        const html = await resp.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return parseProductDetails(doc, link);

    } catch (e) {
        logEvent(`Failed to load product => ${e.message}`);
        throw e;
    }
}

function parseProductDetails(doc, productLink) {
    const photos = [...doc.querySelectorAll('div.mpof_ki.m7f5_5x.m389_6m._07951_hTsZl img')]
        .map(img => img.src)
        .filter(src => src && src.trim() !== '');

    const title = extractText(doc.querySelector('h1.mp4t_0'), 'No title');
    const quantity = parseQuantity(doc);
    const { price, condition, isSmart } = parsePriceConditionAndSmart(doc);
    const flatData = parseTableData(findFirstTable(doc));
    const sellerName = parseSellerName(doc);
    const sellerLink = parseSellerLink(doc);
    const category = parseCategory(doc);
    const description = parseDescription(doc);

    return {
        dataType: 'product',
        photos,
        title,
        quantity,
        price,
        description,
        condition,
        isSmart,
        sellerName,
        sellerLink,
        productLink,
        ...flatData,
        category
    };
}

function parseQuantity(doc) {
    const el = doc.querySelector('div.mpof_ki.m389_6m.mgn2_13.mgmw_3z.m3h2_8.mqu1_21.mr3m_1');
    if (!el) return 1;
    const match = el.textContent.trim().match(/\d+/);
    return match ? parseInt(match[0], 10) : 1;
}

function parseDescription(doc) {
    const el = doc.querySelector('div.mgn2_14.mp0t_0a.mqu1_21.mli8_k4.mgmw_wo.msts_pt._0d3bd_K6Qpj');
    if (!el) return { text: 'No desc', images: [] };
    const text = el.textContent.trim();
    const images = [...el.querySelectorAll('img')].map(i => i.src);
    return { text, images };
}

function parsePriceConditionAndSmart(doc) {
    const priceDiv = doc.querySelector(
        'div._7030e_qVLm- > div.mli8_k4.msa3_z4.mqu1_1.mp0t_ji.m9qz_yo.mgn2_27.mgn2_30_s.mpof_vs.munh_8.mp4t_4'
    );
    let price = 'Price not found';

    if (priceDiv) {
        const spans = priceDiv.querySelectorAll('span');
        if (spans.length >= 4) {
            const whole = spans[1].textContent.trim().replace(',', '');
            const frac = spans[2].textContent.trim();
            const currency = spans[3].textContent.trim();
            price = `${whole}.${frac} ${currency}`;
        }
    }

    const condition = extractText(
        doc.querySelector('p.mgmw_3z.mgn2_14.mqu1_21.mp4t_0'),
        'Condition not found'
    );
    const isSmart = !!doc.querySelector('picture img[alt="Smart!"]');
    return { price, condition, isSmart };
}

function parseSellerLink(doc) {
    let s = doc.querySelector('a.mgn2_14.mp0t_0a.mgmw_wo.mqu1_21.mj9z_5r.mli8_k4.mqen_m6.l1hgn');
    if (s) return s.href;
    s = doc.querySelector('a[href*="/uzytkownik/"][data-analytics-interaction-label="allSellersItemsLink"]');
    if (s) return s.href;
    return 'Seller link not found';
}

function parseSellerName(doc) {
    let sn = extractText(
        doc.querySelector('div.mp0t_ji.m9qz_yq.mgn2_16.mgn2_17_s.munh_0.m3h2_0.mp4t_0.mryx_8.mqu1_1j.mgmw_wo'),
        'Seller not found'
    );
    if (sn.startsWith('od ')) sn = sn.substring(3).trim();
    return sn;
}

function parseCategory(doc) {
    const bcList = doc.querySelectorAll('nav ol li[itemprop="itemListElement"]');
    if (!bcList.length) return 'Category not found';
    const lastBC = bcList[bcList.length - 2]?.querySelector('a');
    return lastBC ? lastBC.textContent.trim() : 'Category not found';
}

function findFirstTable(doc) {
    const tables = doc.querySelectorAll('table');
    if (!tables.length) return [];
    return tables[0].querySelectorAll('tbody');
}

function parseTableData(tbodies) {
    const result = {};
    tbodies.forEach(tb => {
        const rows = tb.querySelectorAll('tr');
        rows.forEach(row => {
            const paramEl = row.querySelector('td:first-child');
            const valEl = row.querySelector('td:last-child a') || row.querySelector('td:last-child');
            const paramText = paramEl?.textContent.trim();
            const valText = valEl ? valEl.textContent.trim() : '';
            if (paramText && valText) {
                const key = paramText.replace(/\s+/g, '_').toLowerCase();
                result[key] = valText;
            }
        });
    });
    return result;
}

async function parseShippingNaAdres() {
    logEvent('parseShippingNaAdres => started');
    const link = document.querySelector('a[href="#shipping-info"]');
    if (!link) {
        logEvent('parseShippingNaAdres => no shipping link => null');
        return null;
    }
    link.click();
    await delay(2000);

    const maxAttempts = 10;
    const interval = 1000;
    let naAdresBlock = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        await delay(interval);
        naAdresBlock = [...document.querySelectorAll('div.mp4t_0.m3h2_0.mryx_0.munh_0')]
            .find(b => b.textContent.includes('Na adres'));
        if (naAdresBlock) break;
    }
    if (!naAdresBlock) {
        logEvent('parseShippingNaAdres => not found after attempts');
        return null;
    }

    const rows = naAdresBlock.querySelectorAll(
        '.mpof_ki.mr3m_1.mjyo_6x.gel0f.g1s2l.myre_zn.mg9e_16.mvrt_16.mj7a_16.mh36_16.msts_hk'
    );

    let prices = [];
    rows.forEach(row => {
        const priceEls = row.querySelectorAll('.mpof_ki.mr3m_1.mjyo_6x.gel0f.g1iw8.g133a.m7f5_0a.mzmg_f9');
        const rowPrices = [];
        priceEls.forEach(p => {
            const text = p.innerText.trim();
            if (text.includes('zł')) {
                const cost = parseFloat(text.replace(/\s*zł\s*$/, '').replace(',', '.'));
                if (cost > 0) rowPrices.push(cost);
            }
        });
        if (rowPrices.length) prices.push(rowPrices[0]);
    });
    if (!prices.length) return null;
    return Math.min(...prices);
}

function extractText(el, fallback) {
    return el ? el.textContent.trim() : fallback;
}

function delay(ms) {
    return new Promise(res => setTimeout(res, ms));
}

function sendMessage(msg, cb) {
    chrome.runtime.sendMessage(msg, cb);
}

function logEvent(msg) {
    console.log(`[logEvent] => ${msg}`);
    chrome.runtime.sendMessage({ action: 'logEvent', message: msg }, () => {});
}
