import { sendDataToServer } from './socketManager.js';

// Глобальные задержки (в миллисекундах)
const DELAYS = {
    BETWEEN_PRODUCTS: 120000, // 2 минуты между товарами
    PRODUCT_CLOSE: 2000       // Задержка перед закрытием вкладки (оставим как было)
};

/**
 * Глобальные переменные
 */
let sellerData = null;
let currentPage = 1;
let productIndex = 0;
let mainTabId = null;
let linksQueue = [];
let productsOnThisPage = 0;
let productsParsedCount = 0;

function normalizeSellerLink(link) {
    const suffix = '/sklep';
    if (link.endsWith(suffix)) {
        return link.slice(0, -suffix.length);
    }
    return link;
}

export function handleStartParsing(data) {
    const link = data?.link;
    if (!link) {
        console.warn('[parsingManager] handleStartParsing => no link provided');
        return;
    }
    currentPage = (typeof data.currentPage === 'number') ? data.currentPage : 1;
    productIndex = (typeof data.productIndex === 'number') ? data.productIndex : 0;

    console.log(`[parsingManager] handleStartParsing => link=${link}, currentPage=${currentPage}, productIndex=${productIndex}`);
    const fullUrl = `${link}?p=${currentPage}`;
    chrome.tabs.create({ url: fullUrl, active: true }, (tab) => {
        mainTabId = tab.id;
        console.log('[parsingManager] start_parsing => mainTabId=', mainTabId);
    });
}

export function handleSellerData(data) {
    sellerData = {
        sellerName: data.sellerName || 'Unknown',
        sellerLink: normalizeSellerLink(data.sellerLink || ''),
        sellerType: data.sellerType || 'Unknown',
        totalPages: data.totalPages || 1
    };
    linksQueue = data.products || [];
    productsOnThisPage = linksQueue.length;
    productsParsedCount = 0;

    console.log('[parsingManager] handleSellerData => page=', currentPage, '/', sellerData.totalPages,
        ', found', productsOnThisPage, 'products => productIndex=', productIndex);

    if (productIndex > 0 && productIndex < linksQueue.length) {
        linksQueue.splice(0, productIndex);
        console.log(`[parsingManager] handleSellerData => skipping first ${productIndex} => remain=${linksQueue.length}`);
    }

    sendSellerState();
    if (linksQueue.length > 0) {
        openNextProduct();
    } else {
        doneWithThisPage();
    }
}

export function handleProductData(data) {
    console.log('[parsingManager] handleProductData =>', data.title || data.productLink);
}

export function handleRequestNextLink() {
    return { status: 'done', link: null };
}

export function handlePageScraped(tab) {
    console.log('[parsingManager] handlePageScraped => ignoring');
}

export function handleProductParsed(productData, productTabId) {
    console.log('[parsingManager] handleProductParsed => parsed =>', productData?.title);
    productIndex++;
    productsParsedCount++;
    sendSellerState();

    setTimeout(() => {
        if (!productTabId) {
            console.warn('[parsingManager] handleProductParsed => no productTabId => cannot remove');
            return;
        }
        console.log('[parsingManager] closing product tab =>', productTabId);

        chrome.tabs.remove(productTabId, () => {
            if (chrome.runtime.lastError) {
                console.warn('[parsingManager] remove error =>', chrome.runtime.lastError.message);
            } else {
                console.log('[parsingManager] product tab closed =>', productTabId);
            }

            if (productsParsedCount < productsOnThisPage) {
                openNextProduct(); // Следующий товар через задержку в openNextProduct
            } else {
                console.log('[parsingManager] page done => next page or stop');
                doneWithThisPage();
            }
        });
    }, DELAYS.PRODUCT_CLOSE); // Задержка перед закрытием вкладки
}

async function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function openNextProduct() {
    if (!linksQueue.length) {
        console.log('[parsingManager] openNextProduct => no more products => doneWithThisPage');
        doneWithThisPage();
        return;
    }

    const link = linksQueue.shift();
    console.log(`[parsingManager] openNextProduct => link=${link}, nextIdx=${productIndex + 1}`);

    // Добавляем задержку 2 минуты перед открытием следующего товара
    await delay(DELAYS.BETWEEN_PRODUCTS);

    chrome.tabs.create({ url: link, active: true }, (tab) => {
        console.log('[parsingManager] created product tab =>', tab.id, 'for product #', productIndex + 1);
    });
}

export function doneWithThisPage() {
    currentPage++;
    productIndex = 0;
    sendSellerState();

    if (sellerData && currentPage <= sellerData.totalPages && sellerData.sellerLink) {
        const nextUrl = `${sellerData.sellerLink}?p=${currentPage}`;
        console.log('[parsingManager] doneWithThisPage => go =>', nextUrl);

        if (mainTabId) {
            chrome.tabs.update(mainTabId, { url: nextUrl, active: true }, () => {
                console.log('[parsingManager] mainTab =>', nextUrl);
            });
        }
    } else {
        console.log('[parsingManager] no more pages => close mainTab');
        closeMainTab();
    }
}

function closeMainTab() {
    if (mainTabId) {
        chrome.tabs.remove(mainTabId, () => {
            console.log('[parsingManager] mainTab closed => all done');
            mainTabId = null;
        });
    }
}

function sendSellerState() {
    if (!sellerData) {
        console.warn('[parsingManager] sendSellerState => no sellerData?');
        return;
    }
    const payload = {
        dataType: 'seller',
        sellerName: sellerData.sellerName,
        sellerLink: sellerData.sellerLink,
        sellerType: sellerData.sellerType,
        totalPages: sellerData.totalPages,
        currentPage,
        productIndex
    };
    console.log('[parsingManager] sendSellerState => sending =>', payload);
    sendDataToServer(payload);
}
