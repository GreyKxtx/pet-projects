// parsing.js

/**
 * Пример: безопасно извлекаем текст из элемента.
 */
export function extractText(el, fallback = 'N/A') {
    return el ? el.textContent.trim() : fallback;
}

/**
 * Парсим страницу товара из заранее созданного DOM (через DOMParser).
 * Возвращаем объект с данными, извлечёнными из doc.
 */
export function parseProductDetails(doc, productLink) {
    // Пример кода:
    const photos = [...doc.querySelectorAll('div.mpof_ki.m7f5_5x.m389_6m._07951_hTsZl img')]
        .map((img) => img.src)
        .filter((src) => src && src.trim() !== '');

    const title = extractText(doc.querySelector('h1.mp4t_0'), 'No title');

    const quantity = parseQuantity(doc);
    const { price, condition, isSmart } = parsePriceConditionAndSmart(doc);

    const flatData = parseTableData(findFirstTable(doc));
    const sellerName = parseSellerName(doc);
    const sellerLink = parseSellerLink(doc);
    const category   = parseCategory(doc);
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

/**
 * Асинхронно ищем минимальную стоимость доставки на странице.
 */
export async function parseShippingNaAdres() {
    // Пример кода:
    console.log('parseShippingNaAdres => started');
    const link = document.querySelector('a[href="#shipping-info"]');
    if (!link) {
        console.log('parseShippingNaAdres => NO shipping link => returning null');
        return null;
    }
    link.click();

    const maxAttempts = 10;
    const interval = 500;
    let naAdresBlock = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        await delay(interval);
        console.log(`parseShippingNaAdres => attempt #${attempt}`);

        const candidates = document.querySelectorAll('div.mp4t_0.m3h2_0.mryx_0.munh_0');
        naAdresBlock = [...candidates].find((el) =>
            el.textContent.includes('Na adres')
        );
        if (naAdresBlock) {
            break;
        }
    }

    if (!naAdresBlock) {
        return null;
    }

    // ... и дальше ваш код извлечения цен
    // В итоге возвращаете minPrice или null
}

/**
 * Парсим описание, категорию, таблицу, и т.д.
 */
function parseDescription(doc) { /* ... */ }
function parseCategory(doc)    { /* ... */ }
function parseSellerName(doc)  { /* ... */ }
function parseSellerLink(doc)  { /* ... */ }
function parseTableData(tbodies) { /* ... */ }
function findFirstTable(doc)   { /* ... */ }
/* ... и т.д. — Вспомогательные функции */

/**
 * Пример для цены, состояния, Smart!:
 */
function parsePriceConditionAndSmart(doc) {
    // ...
    return { price, condition, isSmart };
}
function parseQuantity(doc) {
    // ...
    return 1; // или сколько найдёте
}

/**
 * Также экспортируем «задержку» для удобства,
 * если нужно делать setTimeout:
 */
export function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

