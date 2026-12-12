function getQueryParam(param)
{
    let urlSearchParams = new URLSearchParams(window.location.search);
    return urlSearchParams.get(param);
}
function readSymbolFromQueryString()
{
    return getQueryParam('symbol');
}

function cloneTemplateInto(templateId, targetId, rewrites)
{
    const tmpl = document.querySelector(`#${templateId}`);
    if (!tmpl) return;
    const target = document.querySelector(`#${targetId}`);
    if (!target) return;
    target.innerText = '';
    const clone = tmpl.content.cloneNode(true);
    if (rewrites)
    {
        const script = clone.querySelector('script');
        script.textContent = rewrites(script.textContent);
    }
    target.appendChild(clone);
}
const symbol = readSymbolFromQueryString() || 'NASDAQ:AAPL';
function setSymbol(scriptContent)
{
    return scriptContent.replace(/"symbol": "([^"]*)"/g, () =>
    {
        return `"symbol": "${symbol}"`;
    });
}
cloneTemplateInto('symbol-info-template', 'symbol-info', setSymbol);
cloneTemplateInto('advanced-chart-template', 'advanced-chart');
cloneTemplateInto('bottom-panel-template', 'bottom-panel-container');
cloneTemplateInto('sidebar-template', 'sidebar');
cloneTemplateInto('top-stories-template', 'top-stories', setSymbol);
cloneTemplateInto('economic-calendar-template', 'economic-calendar');
cloneTemplateInto('technical-analysis-template', 'technical-analysis', setSymbol);
if (symbol)
{
    document.title = `Stock Details - ${symbol}`;
}

