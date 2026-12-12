document.addEventListener('DOMContentLoaded', () =>
{
    const tradeButton = document.querySelector('.trade-button');
    const sidebar = document.getElementById('sidebar');
    const bottomPanel = document.getElementById('bottom-panel');

    tradeButton.addEventListener('click', () =>
    {
        const isSidebarHidden = sidebar.classList.contains('hidden');

        // Переключаем видимость боковой панели
        sidebar.classList.toggle('hidden');

        // Управляем классами активности
        if (isSidebarHidden)
        {
            tradeButton.classList.add('active-sidebar');
            bottomPanel.classList.remove('active-bottom-panel');
        } else
        {
            tradeButton.classList.remove('active-sidebar');
            bottomPanel.classList.add('active-bottom-panel');
        }
    });
});



document.addEventListener('DOMContentLoaded', () =>
{
    const tabButtons = document.querySelectorAll('.tab-button');
    const subTabButtons = document.querySelectorAll('.sub-tab-button');
    const orderSubTabButtons = document.querySelectorAll('.order-sub-tab-button');

    let lastActiveTab = '';


    tabButtons.forEach(button =>
    {
        button.addEventListener('click', () =>
        {
            const target = button.getAttribute('data-target');

            if (lastActiveTab === target)
            {

                document.querySelectorAll('.tab-content').forEach(content =>
                {
                    content.classList.remove('active');
                });
                button.classList.remove('active');
                lastActiveTab = '';
                return;
            }


            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');


            document.querySelectorAll('.tab-content').forEach(content =>
            {
                content.classList.remove('active');
            });

            if (target === 'trade')
            {

                document.querySelectorAll('.sub-tab-content').forEach(content =>
                {
                    content.classList.remove('active');
                });
                document.querySelectorAll('.order-sub-tab-content').forEach(content =>
                {
                    content.classList.remove('active');
                });
            } else
            {
                const targetContent = document.getElementById(target);
                if (targetContent)
                {
                    targetContent.classList.add('active');
                } else
                {
                    console.error(`Content with ID ${target} not found.`);
                }

                if (target === 'account-manager')
                {

                    const defaultSubTab = document.querySelector('.sub-tab-button.active');
                    if (defaultSubTab)
                    {
                        defaultSubTab.click();
                    }
                }
            }

            lastActiveTab = target;
        });
    });


    subTabButtons.forEach(button =>
    {
        button.addEventListener('click', () =>
        {
            const target = button.getAttribute('data-target');

            // Активируем выбранное подменю
            subTabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');


            document.querySelectorAll('.sub-tab-content').forEach(content =>
            {
                content.classList.remove('active');
            });

            const targetContent = document.getElementById(target);
            if (targetContent)
            {
                targetContent.classList.add('active');
            } else
            {
                console.error(`Sub-tab content with ID ${target} not found.`);
            }


            document.querySelectorAll('.order-sub-tab-content').forEach(content =>
            {
                content.classList.remove('active');
            });
        });
    });


    orderSubTabButtons.forEach(button =>
    {
        button.addEventListener('click', () =>
        {
            const target = button.getAttribute('data-target');


            orderSubTabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');


            document.querySelectorAll('.order-sub-tab-content').forEach(content =>
            {
                content.classList.remove('active');
            });

            const targetContent = document.getElementById(target);
            if (targetContent)
            {
                targetContent.classList.add('active');
            } else
            {
                console.error(`Order sub-tab content with ID ${target} not found.`);
            }
        });
    });

    document.querySelector('.tab-button.active')?.click();
});






document.addEventListener('DOMContentLoaded', () =>
{
    const loginForm = document.getElementById('login-form');
    const accountInfo = document.getElementById('account-info');
    const userNameDisplay = document.getElementById('user-name-display');
    const balanceDisplay = document.getElementById('balance-display');

    // При загрузке страницы проверяем авторизацию
    fetch('/api/user-info')
        .then(response => response.json())
        .then(data =>
        {
            if (data.username && data.username !== 'Not logged in')
            {
                userNameDisplay.textContent = data.username;
                // Извлекаем баланс и валюту из объекта
                const balance = data.balance && data.balance.balance !== undefined ? data.balance.balance : '0';
                const currency = data.balance && data.balance.currency !== undefined ? data.balance.currency : 'USD';
                balanceDisplay.textContent = `${balance} ${currency}`;
                loginForm.classList.add('hidden');
                accountInfo.classList.remove('hidden');
            } else
            {
                loginForm.classList.remove('hidden');
                accountInfo.classList.add('hidden');
            }
        })
        .catch(error => console.error('Error fetching user info:', error));
});


