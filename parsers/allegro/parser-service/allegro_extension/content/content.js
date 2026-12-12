(() => {
  let currentSessionId = null;
  let observer = null;
  let lastParsedCount = 0;
  let keepAliveInterval = null;

  function extractSessionId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('session_id');
  }

  function logEvent(msg) {
    chrome.runtime.sendMessage({ action: 'logEvent', message: msg }, () => {});
  }

  function sendDataToServer(data) {
    chrome.runtime.sendMessage({ action: 'sendData', data }, () => {});
  }

  function registerSession(sessionId) {
    chrome.runtime.sendMessage({ action: 'register', session_id: sessionId }, (res) => {
      console.log('[content.js] register =>', res);
    });
  }

  function startKeepAlive() {
    if (!keepAliveInterval) {
      keepAliveInterval = setInterval(() => {
        chrome.runtime.sendMessage({ action: 'keepAlive' }, () => {});
      }, 3000);
    }
  }
  function stopKeepAlive() {
    if (keepAliveInterval) {
      clearInterval(keepAliveInterval);
      keepAliveInterval = null;
    }
  }

  function openTab(url) {
    chrome.runtime.sendMessage({ action: 'openTab', url }, () => {});
  }

  function closeCurrentTab() {
    chrome.runtime.sendMessage({ action: 'closeTab' }, () => {});
  }

  function init() {
    const sid = extractSessionId();
    if (sid) {
      currentSessionId = sid;
      registerSession(currentSessionId);
      logEvent(`Session ID set => ${currentSessionId}`);
    }

    startKeepAlive();
    checkPageType();

    // Подключаем MutationObserver, чтобы отслеживать динамические изменения
    const target = document.body;
    const config = { childList: true, subtree: true };
    observer = new MutationObserver(() => {
      const productsNow = getProductLinks().length;
      if (productsNow !== lastParsedCount) {
        console.log('[content.js] DOM changed => re-check');
        checkPageType();
      }
    });
    observer.observe(target, config);
  }

  function checkPageType() {
    const url = window.location.href;
    if (url.includes('uzytkownik')) {
      logEvent('Detected shop page');
      scrapeShopPage();
    } else if (url.includes('oferta')) {
      logEvent('Detected product page');
      scrapeProductPage();
    } else if (url.includes('allegro.pl')) {
      logEvent('Detected Allegro main page (or subpage)');
    } else {
      logEvent('Unsupported page => close');
      closeCurrentTab();
    }
  }

  async function scrapeShopPage() {
    const sellerName = await getSellerName();
    const sellerLinkResult = await getSellerLink();
    const sellerLink = sellerLinkResult === 'Seller link not found' ? '' : sellerLinkResult;
    const sellerType = getSellerType();

    const totalPages = getTotalPages();
    const productLinks = getProductLinks();
    const productsCount = productLinks.length;

    if (!sellerLink) {
      logEvent('Seller link not found => cannot proceed');
      closeCurrentTab();
      chrome.runtime.sendMessage({ action: 'parsing_error', message: 'Seller link not found.' });
      return;
    }

    logEvent(`Found pages=${totalPages}, products=${productsCount}, seller=${sellerName}, link=${sellerLink}`);

    if (productsCount === 0) {
      logEvent('No products found => page_scraped => currentPage=1');
      chrome.runtime.sendMessage({ action: 'page_scraped', totalPages, currentPage: 1 });
      return;
    }

    if (productsCount === lastParsedCount) {
      console.log('[content.js] No new products => skip');
      return;
    }

    lastParsedCount = productsCount;

    sendDataToServer({
      dataType: 'seller',
      sellerName,
      sellerLink,
      sellerType,
      totalPages,
      products: productLinks
    });

    try {
      for (const link of productLinks) {
        await delay(getRandomDelay());
        openTab(link);
      }
    } catch (err) {
      console.error('[scrapeShopPage] error =>', err);
      logEvent('Error opening product tabs => ' + err.message);
      chrome.runtime.sendMessage({ action: 'parsing_error', message: 'Failed to open product tabs.' });
    }

    chrome.runtime.sendMessage({ action: 'page_scraped', totalPages, currentPage: 1 }, () => {});
  }

  function getSellerType() {
    const el = document.querySelector('span.m3h2_8.mpof_vs.msa3_z4.mp0t_0a.mgmw_wo.mli8_k4.mgn2_13.mqu1_16');
    return el ? el.textContent.trim() : 'Seller type not determined';
  }

  function getSellerName() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const el = document.querySelector('a[itemprop="item"][href*="/uzytkownik/"] span[itemprop="name"]');
        resolve(el ? el.textContent.trim() : 'Seller name not found');
      }, 2000);
    });
  }

  function getSellerLink() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const el = document.querySelector('a[itemprop="item"][href*="/uzytkownik/"]');
        resolve(el ? el.href : 'Seller link not found');
      }, 2000);
    });
  }

  function getTotalPages() {
    const el = document.querySelector('span._1h7wt.mgmw_wo.mh36_8.mvrt_8');
    return el ? parseInt(el.textContent.trim(), 10) : 1;
  }

  function getProductLinks() {
    const productEls = document.querySelectorAll(
        'a.mgn2_14.mp0t_0a.mgmw_wo.mj9z_5r.mli8_k4.mqen_m6.l1qs9.l1jot.meqh_en.mpof_z0.mqu1_16.m6ax_n4._1e32a_f18Kx'
    );
    return [...productEls].map((el) => el.href);
  }

  function getRandomDelay() {
    return Math.floor(Math.random() * 7000) + 9000; // 9-16 секунд
  }

  function delay(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }

  async function scrapeProductPage() {
    const url = window.location.href;
    try {
      const productData = await loadProductPage(url);
      sendDataToServer(productData);
      logEvent(`Finished parsing product => ${url}`);
      closeCurrentTab();
    } catch (error) {
      console.error('[scrapeProductPage] =>', error);
      logEvent('Error loading product page => ' + error);
      chrome.runtime.sendMessage({ action: 'parsing_error', message: `Error => ${error.message}` });
      closeCurrentTab();
    }
  }

  async function loadProductPage(productLink, retry = 0) {
    const MAX = 5;
    const BASE = 9000;
    try {
      logEvent('Loading product => ' + productLink);
      const resp = await fetch(productLink);

      if (resp.status === 429) {
        if (retry < MAX) {
          const dt = BASE * Math.pow(2, retry);
          logEvent(`429 => wait ${dt} ms => attempt=${retry+1}`);
          await delay(dt);
          return loadProductPage(productLink, retry + 1);
        } else {
          throw new Error('HTTP 429 => max retries');
        }
      }

      if (!resp.ok) {
        throw new Error(`HTTP error => ${resp.status}`);
      }

      const html = await resp.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      const productData = parseProductDetails(doc, productLink);
      logEvent('Product data parsed');
      return productData;
    } catch (e) {
      console.error('[loadProductPage] =>', e);
      logEvent('Failed to load product => ' + e.message);
      throw e;
    }
  }

  // --- Теперь ищем цену через новый селектор ---
  function parseProductDetails(doc, productLink) {
    // Фильтруем фото (убираем пустые ссылки, если нужно)
    const photos = [...doc.querySelectorAll('div.mpof_ki.m7f5_5x.m389_6m._07951_hTsZl img')]
        .map((img) => img.src)
        .filter((src) => src && src.trim() !== '');

    const title = extractText(doc.querySelector('h1.mp4t_0'), 'No title');
    const quantity = parseQuantity(doc);

    // Используем новую логику parsePriceConditionAndSmart
    const { price, condition, isSmart } = parsePriceConditionAndSmart(doc);
    const flatData = parseTableData(findFirstTable(doc));
    const sellerName = parseSellerName(doc);
    const sellerLink = parseSellerLink(doc);
    const category = parseCategory(doc);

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
      ...flatData,
      category
    };
  }

  function parseQuantity(doc) {
    const quantitySelector = 'div.mpof_ki.m389_6m.mgn2_13.mgmw_3z.m3h2_8.mqu1_21.mr3m_1';
    const el = doc.querySelector(quantitySelector);
    if (!el) {
      return 1;
    }
    const text = el.textContent.trim();
    const match = text.match(/\d+/);
    return match ? parseInt(match[0], 10) : 1;
  }

  function extractText(el, fallback) {
    return el ? el.textContent.trim() : fallback;
  }

  function parseDescription(doc) {
    const el = doc.querySelector('div.mgn2_14.mp0t_0a.mqu1_21.mli8_k4.mgmw_wo.msts_pt._0d3bd_K6Qpj');
    if (!el) return { text: 'No desc', images: [] };
    const text = el.textContent.trim();
    const images = [...el.querySelectorAll('img')].map((i) => i.src);
    return { text, images };
  }

  // --- Новая логика для цены ---
  function parsePriceConditionAndSmart(doc) {
    // Ищем блок, где лежат несколько span:
    // [0] = "cena"
    // [1] = "1850,"
    // [2] = "00"
    // [3] = "zł"
    const priceDiv = doc.querySelector(
        'div._7030e_qVLm- > div.mli8_k4.msa3_z4.mqu1_1.mp0t_ji.m9qz_yo.mgn2_27.mgn2_30_s.mpof_vs.munh_8.mp4t_4'
    );

    let price = 'Price not found';

    if (priceDiv) {
      // Найдём span-ы
      const spans = priceDiv.querySelectorAll('span');
      if (spans.length >= 4) {
        const whole = spans[1].textContent.trim().replace(',', '');
        const frac = spans[2].textContent.trim();
        const currency = spans[3].textContent.trim(); // обычно "zł"
        price = `${whole}.${frac} ${currency}`;
      }
    }

    // Состояние
    const condition = extractText(
        doc.querySelector('p.mgmw_3z.mgn2_14.mqu1_21.mp4t_0'),
        'Condition not found'
    );
    // Smart
    const isSmart = !!doc.querySelector('picture img[alt="Smart!"]');

    return { price, condition, isSmart };
  }

  function parseSellerLink(doc) {
    const sel = doc.querySelector('a.mgn2_14.mp0t_0a.mgmw_wo.mqu1_21.mj9z_5r.mli8_k4.mqen_m6.l1hgn');
    return sel ? sel.href : 'Seller link not found';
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
    if (bcList.length === 0) {
      logEvent('Breadcrumbs not found.');
      return 'Category not found';
    }
    const lastBC = bcList[bcList.length - 2]?.querySelector('a');
    return lastBC ? lastBC.textContent.trim() : 'Category not found';
  }

  function findFirstTable(doc) {
    const tables = doc.querySelectorAll('table');
    return tables.length > 0 ? tables[0].querySelectorAll('tbody') : [];
  }

  function parseTableData(tbodies) {
    const flatData = {};
    tbodies.forEach((tb) => {
      const rows = tb.querySelectorAll('tr');
      rows.forEach((row) => {
        const paramEl = row.querySelector('td:first-child');
        const valEl = row.querySelector('td:last-child a') || row.querySelector('td:last-child');
        const paramText = paramEl?.textContent.trim();
        const valText = valEl ? valEl.textContent.trim() : '';
        if (paramText && valText) {
          const key = paramText.replace(/\s+/g, '_').toLowerCase();
          flatData[key] = valText;
        }
      });
    });
    return flatData;
  }

  window.addEventListener('load', () => {
    init();
  });
})();
