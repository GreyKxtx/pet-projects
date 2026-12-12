importScripts('socket.io.min.js');

(() => {
  let socket = null;
  let currentSessionId = null;
  let openedTabs = [];
  let totalPages = 0;
  let currentPage = 1;
  let sellerLink = '';
  let isParsing = false;
  let mainTabId = null;
  let productTabsCount = 0;

  // ------------------------------------------
  // 1) ?????? ?????????????????? (Manifest V3)
  // ------------------------------------------
  chrome.runtime.onInstalled.addListener(() => {
    console.log('[background.js] onInstalled => Extension installed');
    setStatus('Idle', 'Extension installed and ready');
  });

  // ------------------------------------------
  // 2) ?????????????????????????? ????????????
  // ------------------------------------------
  function initSocket() {
    if (!currentSessionId) {
      console.error('[initSocket] No session_id => cannot init socket');
      return;
    }
    console.log(`[initSocket] session_id=${currentSessionId}, connecting to Socket.IO...`);

    // ???????????????????????? ?? ?????????????? Socket.IO:
    socket = io('http://localhost:8000', {path:"/socket.io", transports: ['websocket'] });

    socket.on('connect', () => {
      console.log('[Socket.IO] connect => emit register()');
      socket.emit('register', { session_id: currentSessionId });
    });

    socket.on('registered', (data) => {
      console.log(`[Socket.IO] registered => ${JSON.stringify(data)}`);
      socket.emit('extension_ready', { session_id: currentSessionId });
      console.log(`[Socket.IO] extension_ready => session_id=${currentSessionId}`);
    });

    socket.on('start_parsing', (data) => {
      console.log(`[Socket.IO] start_parsing => ${JSON.stringify(data)}`);
      const { link } = data;
      if (link) {
        console.log(`[start_parsing] => open link=${link}`);
        chrome.tabs.create({ url: link, active: false }, (tab) => {
          console.log(`[start_parsing] => tab created ID=${tab.id}`);
        });
      }
    });

    socket.on('error', (data) => {
      console.error(`[Socket.IO] error => ${JSON.stringify(data)}`);
      stopParsing(`Socket.IO error => ${data.message}`);
    });

    socket.on('status_update', (data) => {
      console.log(`[Socket.IO] status_update => ${JSON.stringify(data)}`);
      if (data.status) {
        updateStatusDisplay(data.status);
      }
    });

    socket.on('disconnect', (reason) => {
      console.warn(`[Socket.IO] disconnect => reason=${reason}`);
      // ?????????? ?????????????? stopParsing(reason) ?????? cleanup()
    });
  }

  // ------------------------------------------
  // 3) ???????????????? 'parsing_completed'
  // ------------------------------------------
  function sendParsingCompleted() {
    console.log('[sendParsingCompleted] => sending "parsing_completed"');
    if (socket && socket.connected) {
      socket.emit('send_data', {
        session_id: currentSessionId,
        dataType: 'parsing_completed',
        message: 'All pages have been scraped successfully.'
      });
    } else {
      console.warn('[sendParsingCompleted] => socket not connected');
    }
    setStatus('Done', 'Parsing completed successfully');
    cleanup();
  }

  // ------------------------------------------
  // 4) stopParsing
  // ------------------------------------------
  function stopParsing(errorMessage) {
    console.log(`[stopParsing] => reason="${errorMessage}"`);
    isParsing = false;

    // ?????????????? ?????????????? sellerLink
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach((t) => {
        if (sellerLink && t.url && t.url.startsWith(sellerLink)) {
          console.log(`[stopParsing] => closing tab=${t.id}, url=${t.url}`);
          chrome.tabs.remove(t.id, () => {
            if (chrome.runtime.lastError) {
              console.error(`[stopParsing] => error closing tab=${t.id}`, chrome.runtime.lastError.message);
            } else {
              console.log(`[stopParsing] => closed tab=${t.id}`);
              const idx = openedTabs.indexOf(t.id);
              if (idx !== -1) {
                openedTabs.splice(idx, 1);
              }
            }
          });
        }
      });
    });

    if (socket && socket.connected) {
      console.log('[stopParsing] => emit parsing_stopped');
      socket.emit('send_data', {
        session_id: currentSessionId,
        dataType: 'parsing_stopped',
        message: `Parsing has been stopped => ${errorMessage}`
      });
    } else {
      console.warn('[stopParsing] => socket not connected => skip');
    }

    setStatus('Error', errorMessage);
    cleanup();
  }

  // ------------------------------------------
  // 5) updateStatusDisplay
  // ------------------------------------------
  function updateStatusDisplay(st) {
    console.log(`[updateStatusDisplay] => status=${st}`);
    chrome.storage.local.set({ currentStatus: st }, () => {
      console.log(`[updateStatusDisplay] => saved status=${st}`);
    });
  }

  function setStatus(status, message) {
    console.log(`setStatus => status=${status}, message="${message}"`);
    chrome.storage.local.set({ currentStatus: status, statusMessage: message }, () => {
      console.log(`(setStatus) => stored {status="${status}", message="${message}"}`);
      if (socket && socket.connected) {
        socket.emit('send_data', {
          session_id: currentSessionId,
          dataType: 'status_update',
          status,
          message
        });
      } else {
        console.warn('[setStatus] => socket not connected => cannot send status_update');
      }
      updateStatusDisplay(status);
    });
  }

  // ------------------------------------------
  // 6) cleanup
  // ------------------------------------------
  function cleanup() {
    console.log('[cleanup] => start');
    if (socket) {
      console.log('[cleanup] => disconnect socket');
      socket.disconnect();
      socket = null;
    }
    openedTabs = [];
    totalPages = 0;
    currentPage = 1;
    sellerLink = '';
    mainTabId = null;
    productTabsCount = 0;
    isParsing = false;
    console.log('[cleanup] => done');
  }

  // ------------------------------------------
  // 7) tabs.onRemoved
  // ------------------------------------------
  chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
    console.log(`[tabs.onRemoved] => tabId=${tabId}, currentPage=${currentPage}, totalPages=${totalPages}, isParsing=${isParsing}`);
    const idx = openedTabs.indexOf(tabId);
    if (idx !== -1) {
      openedTabs.splice(idx, 1);
      productTabsCount = Math.max(productTabsCount - 1, 0);
      console.log(`[tabs.onRemoved] => productTabsCount=${productTabsCount}`);

      if (isParsing && productTabsCount === 0) {
        console.log('[tabs.onRemoved] => no more product tabs => next page or done');
        currentPage += 1;
        if (currentPage <= totalPages) {
          console.log(`[tabs.onRemoved] => go_next_page => currentPage=${currentPage}`);
          if (mainTabId && sellerLink) {
            chrome.tabs.sendMessage(mainTabId, {
              action: 'go_next_page',
              currentPage,
              totalPages
            });
          } else {
            console.error('[tabs.onRemoved] => missing mainTabId or sellerLink => stopParsing');
            stopParsing('missing mainTabId or sellerLink');
          }
        } else {
          console.log('[tabs.onRemoved] => all pages done => sendParsingCompleted');
          sendParsingCompleted();
        }
      }
    }
  });

  // ------------------------------------------
  // 8) onMessage from content.js
  // ------------------------------------------
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log(`[background.js] onMessage => ${JSON.stringify(message)}`);

    if (message.action === 'register') {
      currentSessionId = message.session_id || '';
      console.log(`[onMessage.register] => sessionId=${currentSessionId}`);
      // ?????????????????? mainTabId
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          mainTabId = tabs[0].id;
          console.log(`[onMessage.register] => mainTabId=${mainTabId}`);
        } else {
          console.warn('[onMessage.register] => no active tab found');
        }
      });
      initSocket();
      setStatus('In Progress', 'Parsing started');
      sendResponse({ status: 'registered' });

    } else if (message.action === 'logEvent') {
      console.log(`[onMessage.logEvent] => ${message.message}`);
      if (socket && socket.connected) {
        socket.emit('send_data', {
          session_id: currentSessionId,
          dataType: 'log',
          message: message.message
        });
      }
      sendResponse({ status: 'logged' });

    } else if (message.action === 'sendData') {
      console.log(`[onMessage.sendData] => data=${JSON.stringify(message.data)}`);
      if (socket && socket.connected) {
        const dt = message.data?.dataType;
        if (!dt) {
          console.error('[onMessage.sendData] => missing dataType');
          sendResponse({ status: 'error', message: 'dataType is required' });
          return;
        }
        if (dt === 'seller') {
          sellerLink = message.data.sellerLink || '';
          isParsing = true;
          if (message.data.totalPages) totalPages = message.data.totalPages;
          if (Array.isArray(message.data.products)) {
            productTabsCount = message.data.products.length;
          }
          console.log(`[onMessage.sendData => seller] => link=${sellerLink}, productTabsCount=${productTabsCount}`);
        }
        socket.emit('send_data', {
          session_id: currentSessionId,
          ...message.data
        });
      } else {
        console.warn('[onMessage.sendData] => socket not connected => cannot send to server');
      }
      sendResponse({ status: 'data_sent' });

    } else if (message.action === 'page_scraped') {
      console.log(`[onMessage.page_scraped] => currentPage=${message.currentPage}, totalPages=${message.totalPages}`);
      if (sender.tab && sender.tab.id) {
        if (sender.tab.id !== mainTabId) {
          // ?????????????????? ?????????????? ?? ??????????????
          chrome.tabs.remove(sender.tab.id, () => {
            if (chrome.runtime.lastError) {
              console.error('[page_scraped] error:', chrome.runtime.lastError.message);
            } else {
              console.log(`[page_scraped] => tab=${sender.tab.id} closed`);
            }
          });
        } else {
          console.log('[page_scraped] => this is mainTab => do not close');
        }
      } else {
        console.warn('[page_scraped] => no sender.tab.id => cannot close');
      }
      sendResponse({ status: 'page_scraped_acknowledged' });

    } else if (message.action === 'parsing_error') {
      console.warn(`[onMessage.parsing_error] => ${message.message}`);
      stopParsing(message.message || 'Unknown error');
      sendResponse({ status: 'parsing_error_acknowledged' });

    } else if (message.action === 'scraping_completed') {
      console.log('[onMessage.scraping_completed] => calling sendParsingCompleted()');
      sendParsingCompleted();
      sendResponse({ status: 'scraping_completed_acknowledged' });

    } else if (message.action === 'openTab') {
      const url = message.url;
      console.log(`[onMessage.openTab] => ${url}`);
      chrome.tabs.create({ url, active: false }, (tab) => {
        if (chrome.runtime.lastError) {
          console.error(`[openTab] => ${chrome.runtime.lastError.message}`);
          productTabsCount = Math.max(productTabsCount - 1, 0);
          sendResponse({ status: 'error', message: chrome.runtime.lastError.message });
        } else {
          openedTabs.push(tab.id);
          console.log(`[openTab] => tab=${tab.id} for url=${url}`);
          sendResponse({ status: 'tab_opened', tabId: tab.id });
        }
      });
      return true; // async response

    } else if (message.action === 'closeTab') {
      const tabId = sender.tab ? sender.tab.id : null;
      console.log(`[onMessage.closeTab] => tabId=${tabId}`);
      if (tabId !== null) {
        chrome.tabs.remove(tabId, () => {
          if (chrome.runtime.lastError) {
            console.error('[closeTab] =>', chrome.runtime.lastError.message);
            sendResponse({ status: 'error', message: chrome.runtime.lastError.message });
          } else {
            console.log(`[closeTab] => closed tab=${tabId}`);
            sendResponse({ status: 'tab_closed' });
          }
        });
        return true; // async
      } else {
        console.error('[closeTab] => no tabId => cannot close');
        sendResponse({ status: 'error', message: 'No tab ID found.' });
      }

    } else if (message.action === 'keepAlive') {
      console.log('[onMessage.keepAlive] => respond alive');
      sendResponse({ status: 'alive' });

    } else {
      console.log(`[onMessage.unknown] => ${message.action}`);
      sendResponse({ status: 'unknown_action' });
    }
  });
})();
