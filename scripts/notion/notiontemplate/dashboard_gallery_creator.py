# Dashboard Gallery Creator - Создание красивого Dashboard с галереей карточек
import time
from .config import notion

def create_dashboard_gallery_view(parent_page_id, db_ids):
    """Создает красивый Dashboard с галереей карточек для каждой БД"""
    print("🎨 Создание Dashboard Gallery View...")
    
    # Определяем структуру карточек с иконками и цветами
    dashboard_cards = [
        # Первый ряд
        {
            "title": "Дашборд",
            "icon": "📊",
            "color": "purple",
            "db_key": "dashboard",
            "description": "Центральная панель управления"
        },
        {
            "title": "Задачи", 
            "icon": "✅",
            "color": "blue",
            "db_key": "tasks",
            "description": "Управление задачами"
        },
        {
            "title": "Проекты",
            "icon": "📁", 
            "color": "yellow",
            "db_key": "projects",
            "description": "Управление проектами"
        },
        {
            "title": "Команда",
            "icon": "👥",
            "color": "green", 
            "db_key": "employees",
            "description": "Управление сотрудниками"
        },
        {
            "title": "Встречи/Звонки",
            "icon": "📞",
            "color": "blue",
            "db_key": "meetings", 
            "description": "Планирование встреч"
        },
        {
            "title": "Клиенты",
            "icon": "👥",
            "color": "purple",
            "db_key": "clients",
            "description": "CRM система"
        },
        {
            "title": "Счета",
            "icon": "💰",
            "color": "orange",
            "db_key": "invoices",
            "description": "Финансовый учет"
        },
        # Второй ряд
        {
            "title": "Доходы",
            "icon": "📈",
            "color": "green",
            "db_key": "income_expenses",
            "description": "Доходы компании"
        },
        {
            "title": "Расходы", 
            "icon": "📉",
            "color": "red",
            "db_key": "income_expenses",
            "description": "Расходы компании"
        },
        {
            "title": "Подписки",
            "icon": "🔄",
            "color": "purple",
            "db_key": "subscriptions",
            "description": "Управление подписками"
        },
        {
            "title": "Оплаты",
            "icon": "💳",
            "color": "green",
            "db_key": "invoices",
            "description": "Обработка платежей"
        },
        {
            "title": "Оплаты сотрудникам",
            "icon": "💸",
            "color": "blue",
            "db_key": "employees",
            "description": "Зарплаты и выплаты"
        },
        {
            "title": "Портфолио",
            "icon": "📋",
            "color": "yellow",
            "db_key": "services",
            "description": "Портфолио услуг"
        },
        {
            "title": "Услуги",
            "icon": "🛠️",
            "color": "purple",
            "db_key": "services",
            "description": "Каталог услуг"
        },
        # Третий ряд
        {
            "title": "Закладки",
            "icon": "🔖",
            "color": "purple",
            "db_key": "bookmarks",
            "description": "Полезные ссылки"
        },
        {
            "title": "Цели",
            "icon": "🎯",
            "color": "purple",
            "db_key": "goals",
            "description": "Цели и достижения"
        },
        {
            "title": "Калькулятор",
            "icon": "🧮",
            "color": "red",
            "db_key": "calculator",
            "description": "Расчеты и формулы"
        }
    ]
    
    try:
        # Создаем главный заголовок
        notion.blocks.children.append(
            block_id=parent_page_id,
            children=[
                {
                    "object": "block",
                    "type": "heading_1",
                    "heading_1": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "🚀 Company OS"}
                            }
                        ]
                    }
                },
                {
                    "object": "block",
                    "type": "paragraph",
                    "paragraph": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "Цена лени - твоя непрожитая жизнь"}
                            }
                        ]
                    }
                },
                {
                    "object": "block",
                    "type": "heading_3",
                    "heading_3": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "▼ Навигация"}
                            }
                        ]
                    }
                },
                {
                    "object": "block",
                    "type": "paragraph",
                    "paragraph": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "🧩 Навигация"}
                            }
                        ]
                    }
                }
            ]
        )
        
        print("✅ Создан заголовок Dashboard")
        time.sleep(1)
        
        # Создаем галерею карточек по рядам
        rows = [dashboard_cards[i:i+7] for i in range(0, len(dashboard_cards), 7)]
        
        for row_index, row_cards in enumerate(rows):
            print(f"📋 Создание ряда {row_index + 1} с {len(row_cards)} карточками...")
            
            # Создаем колонки для этого ряда
            columns_children = []
            
            for card in row_cards:
                # Определяем цвет фона карточки
                color_map = {
                    "purple": "purple_background",
                    "blue": "blue_background", 
                    "yellow": "yellow_background",
                    "green": "green_background",
                    "orange": "orange_background",
                    "red": "red_background"
                }
                
                card_color = color_map.get(card["color"], "gray_background")
                
                # Получаем ID базы данных если она существует
                db_id = db_ids.get(card["db_key"], "")
                
                if db_id:
                    # Создаем карточку с ссылкой на базу данных
                    card_content = {
                        "object": "block",
                        "type": "callout",
                        "callout": {
                            "rich_text": [
                                {
                                    "type": "text",
                                    "text": {"content": f"{card['icon']} {card['title']}"},
                                    "annotations": {"bold": True}
                                },
                                {
                                    "type": "text",
                                    "text": {"content": f"\n{card['description']}"}
                                },
                                {
                                    "type": "text",
                                    "text": {"content": "\n"}
                                },
                                {
                                    "type": "mention",
                                    "mention": {
                                        "type": "database",
                                        "database": {"id": db_id}
                                    }
                                }
                            ],
                            "icon": {"emoji": card["icon"]},
                            "color": card_color
                        }
                    }
                else:
                    # Создаем карточку без ссылки (для будущих функций)
                    card_content = {
                        "object": "block",
                        "type": "callout",
                        "callout": {
                            "rich_text": [
                                {
                                    "type": "text",
                                    "text": {"content": f"{card['icon']} {card['title']}"},
                                    "annotations": {"bold": True}
                                },
                                {
                                    "type": "text",
                                    "text": {"content": f"\n{card['description']}"}
                                }
                            ],
                            "icon": {"emoji": card["icon"]},
                            "color": card_color
                        }
                    }
                
                columns_children.append(card_content)
            
            # Добавляем карточки на страницу
            notion.blocks.children.append(
                block_id=parent_page_id,
                children=columns_children
            )
            
            print(f"✅ Создан ряд {row_index + 1} с {len(row_cards)} карточками")
            time.sleep(0.5)
        
        # Добавляем кнопку + New в конце
        notion.blocks.children.append(
            block_id=parent_page_id,
            children=[
                {
                    "object": "block",
                    "type": "callout",
                    "callout": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "+ New"},
                                "annotations": {"bold": True}
                            },
                            {
                                "type": "text",
                                "text": {"content": "\nДобавить новую функцию"}
                            }
                        ],
                        "icon": {"emoji": "➕"},
                        "color": "gray_background"
                    }
                }
            ]
        )
        
        print("✅ Dashboard Gallery создан успешно!")
        return True
        
    except Exception as e:
        print(f"❌ Ошибка создания Dashboard Gallery: {e}")
        return False

def create_database_linked_views(parent_page_id, db_ids):
    """Создает связанные представления для каждой базы данных"""
    print("🔗 Создание связанных представлений баз данных...")
    
    try:
        # Добавляем раздел с базами данных
        notion.blocks.children.append(
            block_id=parent_page_id,
            children=[
                {
                    "object": "block",
                    "type": "heading_2",
                    "heading_2": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "📊 Базы данных"}
                            }
                        ]
                    }
                },
                {
                    "object": "block",
                    "type": "paragraph",
                    "paragraph": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "Прямые ссылки на все базы данных CompanyOS:"}
                            }
                        ]
                    }
                }
            ]
        )
        
        # Группировка баз данных по категориям
        db_categories = {
            "🏢 CORE BUSINESS": ["employees", "clients", "projects", "tasks"],
            "💰 FINANCIAL": ["invoices", "income_expenses", "subscriptions"],
            "📋 OPERATIONS": ["meetings", "documents", "goals"],
            "👥 HR": ["candidates", "freelance"],
            "🛠️ TOOLS": ["dashboard", "bookmarks", "calculator", "services"]
        }
        
        db_names = {
            "employees": "👥 Employees Enhanced",
            "clients": "🤝 Clients", 
            "projects": "🏢 Projects Enhanced",
            "tasks": "📋 Tasks Enhanced",
            "meetings": "📞 Meetings Enhanced",
            "documents": "📄 Documents Enhanced",
            "goals": "🎯 Goals",
            "invoices": "💰 Invoices",
            "income_expenses": "📊 Income & Expenses",
            "subscriptions": "🔄 Subscriptions",
            "candidates": "👤 Candidates",
            "freelance": "💼 Freelance",
            "dashboard": "📊 Dashboard",
            "bookmarks": "🔖 Bookmarks",
            "calculator": "🧮 Calculator",
            "services": "🎯 Services"
        }
        
        for category, db_keys in db_categories.items():
            # Создаем заголовок категории
            notion.blocks.children.append(
                block_id=parent_page_id,
                children=[
                    {
                        "object": "block",
                        "type": "heading_3",
                        "heading_3": {
                            "rich_text": [
                                {
                                    "type": "text",
                                    "text": {"content": category}
                                }
                            ]
                        }
                    }
                ]
            )
            
            # Добавляем базы данных этой категории
            db_links = []
            for db_key in db_keys:
                if db_key in db_ids:
                    db_links.append({
                        "object": "block",
                        "type": "paragraph",
                        "paragraph": {
                            "rich_text": [
                                {
                                    "type": "text",
                                    "text": {"content": "• "}
                                },
                                {
                                    "type": "mention",
                                    "mention": {
                                        "type": "database",
                                        "database": {"id": db_ids[db_key]}
                                    }
                                },
                                {
                                    "type": "text",
                                    "text": {"content": f" - {db_names.get(db_key, db_key)}"}
                                }
                            ]
                        }
                    })
            
            if db_links:
                notion.blocks.children.append(
                    block_id=parent_page_id,
                    children=db_links
                )
            
            time.sleep(0.3)
        
        print("✅ Связанные представления созданы!")
        return True
        
    except Exception as e:
        print(f"❌ Ошибка создания связанных представлений: {e}")
        return False 