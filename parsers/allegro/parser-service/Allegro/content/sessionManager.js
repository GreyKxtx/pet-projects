export function extractSessionId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('session_id');
}

export function registerSession(sessionId) {
    chrome.runtime.sendMessage({ action: 'register', session_id: sessionId }, (res) => {
        console.log('[sessionManager] registerSession => response', res);
    });
}

export function logEvent(message) {
    console.log('[sessionManager] logEvent =>', message);
    chrome.runtime.sendMessage({ action: 'logEvent', message }, () => {});
}
