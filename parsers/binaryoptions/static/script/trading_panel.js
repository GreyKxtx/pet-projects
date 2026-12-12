document.addEventListener('DOMContentLoaded', () =>
{
    const sidebar = document.getElementById('sidebar');

    // Обработчик для кнопок "Sell" и "Buy"
    sidebar.querySelectorAll('.sell, .buy').forEach(button =>
    {
        button.addEventListener('click', function (event)
        {
            event.stopPropagation(); // Предотвращение всплытия события

            const activeTab = sidebar.querySelector('.tab-button-trading-form.active');
            const buttonElement = sidebar.querySelector('.styled-button');


            let text = '';
            if (activeTab)
            {
                const target = activeTab.getAttribute('data-target');
                if (target === 'market')
                {
                    text = `15 AAPL MKT`;
                } else if (target === 'limit')
                {
                    text = `15 AAPL @ 173.67 LMT`;
                } else if (target === 'stop')
                {
                    text = `15 AAPL @ 173.67 STP`;
                }
            }

            // Обновление стиля и текста кнопки
            if (this.classList.contains('sell'))
            {
                buttonElement.classList.remove('buy-selected');
                buttonElement.classList.add('sell-selected');
                buttonElement.innerHTML = `<span class="action-text">Sell</span><br><span class="details-text">${text}</span>`;
                localStorage.setItem('selectedAction', 'Sell'); // Сохранение состояния
            } else if (this.classList.contains('buy'))
            {
                buttonElement.classList.remove('sell-selected');
                buttonElement.classList.add('buy-selected');
                buttonElement.innerHTML = `<span class="action-text">Buy</span><br><span class="details-text">${text}</span>`;
                localStorage.setItem('selectedAction', 'Buy'); // Сохранение состояния
            }
        });
    });

    // Обработчик для вкладок
    sidebar.querySelectorAll('.market-limit-stop button').forEach(button =>
    {
        button.addEventListener('click', function (event)
        {
            event.stopPropagation(); // Предотвращение всплытия события

            // Убираем класс active у всех кнопок
            sidebar.querySelectorAll('.market-limit-stop button').forEach(btn => btn.classList.remove('active'));
            // Добавляем класс active только к нажатой кнопке
            button.classList.add('active');
        });
    });

    // Обработчики для кнопок "Sell" и "Buy" для активации
    sidebar.querySelector('.sell').addEventListener('click', function (event)
    {
        event.stopPropagation(); // Предотвращение всплытия события

        sidebar.querySelector('.sell').classList.add('active');
        sidebar.querySelector('.buy').classList.remove('active');
    });

    sidebar.querySelector('.buy').addEventListener('click', function (event)
    {
        event.stopPropagation(); // Предотвращение всплытия события

        sidebar.querySelector('.buy').classList.add('active');
        sidebar.querySelector('.sell').classList.remove('active');
    });

    // Загрузка состояния из LocalStorage и установка активных вкладок и действий
    const savedTab = localStorage.getItem('selectedTab') || 'market';
    const savedAction = localStorage.getItem('selectedAction') || 'Sell';

    sidebar.querySelector(`.tab-button[data-target="${savedTab}"]`)?.click();

    const actionButton = sidebar.querySelector(`#${savedAction.toLowerCase()}-button`);
    if (actionButton)
    {
        actionButton.click();
    }



    // Обработчик для табов и контента
    const tabs = sidebar.querySelector('.trading-form').querySelectorAll('.tab-button-trading-form');
    const content = sidebar.querySelector('.content');
    const template = sidebar.querySelector('#universal-template');

    tabs.forEach(tab =>
    {
        tab.addEventListener('click', function (event)
        {
            event.stopPropagation(); // Предотвращение всплытия события

            const target = tab.getAttribute('data-target');

            // Очистить текущее содержимое
            content.innerHTML = '';

            // Создать новый элемент из шаблона
            const clone = document.importNode(template.content, true);

            // Найти элемент, который нужно скрыть или показать
            const priceTicksGroup = clone.querySelector('.units-input-group');

            if (priceTicksGroup)
            {
                // Скрывать или показывать элементы в зависимости от вкладки
                if (target === 'market')
                {
                    priceTicksGroup.style.display = 'none';
                } else
                {
                    priceTicksGroup.style.display = '';
                }
            } else
            {
                console.error('Element with class .units-input-group not found.');
            }

            // Вставить новый элемент в контейнер
            content.appendChild(clone);

            // Обновить активное состояние вкладок
            tabs.forEach(btn => btn.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Изначально показывать вкладку "Market"
    if (tabs.length > 0)
    {
        tabs[0].click();
    }
});
