// product_parser.js

let currentSessionId = null; // Переменная для хранения session_id

// Функция для логирования событий
function logEvent(message) {
  if (!currentSessionId) {
    console.error('Session ID не установлен, не удаётся логировать:', message);
    return;
  }

  fetch('http://localhost:5000/api/logs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      timestamp: new Date().toISOString(),
      session_id: currentSessionId // Используем текущую сессию
    })
  })
      .then(response => {
        if (!response.ok) {
          console.error('Не удалось отправить лог:', response.statusText);
        }
      })
      .catch(error => {
        console.error('Ошибка при отправке лога:', error);
      });
}

// Функция для загрузки страницы товара с использованием fetch
async function loadProductPage(productLink, sessionId) {
  currentSessionId = sessionId; // Устанавливаем sessionId перед логированием

  try {
    logEvent(`Загрузка страницы товара: ${productLink}`);
    const response = await fetch(productLink);
    const html = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    // Парсим данные товара
    const productData = parseProductDetails(doc, productLink);
    logEvent(`Данные товара парсированы: ${JSON.stringify(productData)}`);
    return productData;
  } catch (error) {
    console.error(`Не удалось загрузить страницу товара ${productLink}: ${error}`);
    logEvent(`Не удалось загрузить страницу товара ${productLink}: ${error}`);
    throw new Error(`Не удалось загрузить страницу товара ${productLink}`);
  }
}

// Функция для парсинга данных товара
function parseProductDetails(doc, productLink) {
  const photos = Array.from(doc.querySelectorAll('div.mpof_ki.m7f5_5x.m389_6m._07951_hTsZl img')).map(img => img.src);
  const title = extractText(doc.querySelector('h1.mp4t_0.mryx_0.mj7a_4.mvrt_8.mp0t_ji.m9qz_yo.munh_0.mqu1_1j.mgmw_wo.mgn2_21.mgn2_25_s'), "Заголовок не найден");
  const quantity = extractNumber(doc.querySelector('div.mgn2_13.mgmw_3z.m3h2_8.mqu1_21.mr3m_1'), "Количество не найдено");
  const { price, condition, isSmart } = parsePriceConditionAndSmart(doc);
  const flatTableData = parseTableData(findFirstTable(doc)); // Используем обновленную функцию парсинга таблицы
  const sellerName = parseSellerName(doc);
  const sellerLink = parseSellerLink(doc);
  const category = parseCategory(doc);  // Добавляем парсинг категории

  return {
    dataType: 'product',
    photos,
    title,
    quantity,
    price,
    description: parseDescription(doc),
    condition,
    isSmart,
    sellerName,
    sellerLink,
    productLink,
    ...flatTableData, // Разворачиваем плоские данные таблицы в объекте продукта
    category // Добавляем категорию в итоговый объект
  };
}

// Функция для парсинга данных из таблицы и их преобразования в плоскую структуру
function parseTableData(tbodies) {
  const flatData = {}; // Создаем объект для хранения плоской структуры
  tbodies.forEach(tbody => {
    const rows = tbody.querySelectorAll('tr');
    rows.forEach(row => {
      const parameterText = row.querySelector('td:first-child')?.textContent.trim();
      const valueText = row.querySelector('td:last-child a') ? row.querySelector('td:last-child a').textContent.trim() : row.querySelector('td:last-child')?.textContent.trim();

      if (parameterText && valueText) {
        const key = parameterText.replace(/\s+/g, '_').toLowerCase(); // Преобразуем название параметра в ключ
        flatData[key] = valueText; // Записываем значение
      }
    });
  });

  return flatData; // Возвращаем уже плоскую структуру данных
}

// Функция для извлечения категории товара (последний элемент в breadcrumbs)
function parseCategory(doc) {
  const breadcrumbList = doc.querySelectorAll('nav ol li[itemprop="itemListElement"]');
  if (breadcrumbList.length === 0) {
    console.error("Breadcrumbs не найдены.");
    logEvent("Breadcrumbs не найдены.");
    return "Категория не найдена";
  }

  // Получаем текст последнего элемента в breadcrumbs
  const lastBreadcrumb = breadcrumbList[breadcrumbList.length - 2].querySelector('a');
  return lastBreadcrumb ? lastBreadcrumb.textContent.trim() : "Категория не найдена";
}

// Вспомогательные функции для извлечения данных

function extractText(element, fallback) {
  return element ? element.textContent.trim() : fallback;
}

function extractNumber(element, fallback) {
  return element ? parseInt(element.textContent.match(/\d+/)?.[0], 10) : fallback;
}

function parseDescription(doc) {
  const descriptionElement = doc.querySelector('div.mgn2_14.mp0t_0a.mqu1_21.mli8_k4.mgmw_wo.msts_pt._0d3bd_K6Qpj');
  if (!descriptionElement) return { text: "Описание не найдено", images: [] };

  const text = descriptionElement.textContent.trim();
  const images = Array.from(descriptionElement.querySelectorAll('img')).map(img => img.src);

  return { text, images };
}

function parsePriceConditionAndSmart(doc) {
  const price = extractText(doc.querySelector('div.mp0t_ji.m9qz_yo.mgmw_qw.mgn2_21.mgn2_25_s.mpof_vs'), "Цена не найдена");
  const condition = extractText(doc.querySelector('p.mgmw_3z.mgn2_14.mqu1_21.mp4t_0.m3h2_0.mryx_0.munh_0'), "Состояние не найдено");
  const isSmart = !!doc.querySelector('picture img[alt="Smart!"]');
  return { price, condition, isSmart };
}

function parseSellerLink(doc) {
  const sellerLinkElement = doc.querySelector('a.mgn2_14.mp0t_0a.mgmw_wo.mqu1_21.mj9z_5r.mli8_k4.mqen_m6.l1hgn');
  return sellerLinkElement ? sellerLinkElement.href : "Ссылка на продавца не найдена";
}

function parseSellerName(doc) {
  let sellerName = extractText(doc.querySelector('div.mp0t_ji.m9qz_yq.mgn2_16.mgn2_17_s.munh_0.m3h2_0.mp4t_0.mryx_8.mqu1_1j.mgmw_wo'), "Продавец не найден");
  if (sellerName.startsWith('od ')) sellerName = sellerName.substring(3).trim();
  return sellerName;
}
