# Page Structure Builder - Создание визуальной структуры страницы CompanyOS
import time
from .config import notion

def create_page_section(parent_id, title, emoji, description):
    """Создает раздел страницы с заголовком и описанием"""
    try:
        # Создаем heading блок
        notion.blocks.children.append(
            block_id=parent_id,
            children=[
                {
                    "object": "block",
                    "type": "heading_1",
                    "heading_1": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": f"{emoji} {title}"}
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
                                "text": {"content": description}
                            }
                        ]
                    }
                },
                {
                    "object": "block",
                    "type": "divider",
                    "divider": {}
                }
            ]
        )
        print(f"✅ Создан раздел: {emoji} {title}")
        time.sleep(0.5)
        return True
    except Exception as e:
        print(f"❌ Ошибка создания раздела {title}: {e}")
        return False

def create_companyos_page_structure(parent_page_id):
    """Создает полную структуру страницы CompanyOS с разделами"""
    print("🏗️ Создание визуальной структуры CompanyOS...")
    
    sections = [
        {
            "title": "DASHBOARD",
            "emoji": "📊", 
            "description": "Центральная панель управления с настраиваемыми виджетами для быстрого доступа к ключевой информации."
        },
        {
            "title": "CORE BUSINESS",
            "emoji": "🏢",
            "description": "Основные бизнес-процессы: управление проектами, задачами, клиентами и услугами."
        },
        {
            "title": "HUMAN RESOURCES", 
            "emoji": "👥",
            "description": "Управление командой: сотрудники, кандидаты, фрилансеры и HR-процессы."
        },
        {
            "title": "FINANCIAL SYSTEM",
            "emoji": "💰", 
            "description": "Финансовое управление: счета, доходы, расходы и подписки."
        },
        {
            "title": "OPERATIONS",
            "emoji": "📋",
            "description": "Операционная деятельность: встречи, документооборот и цели компании."
        },
        {
            "title": "TOOLS & UTILITIES",
            "emoji": "🛠️",
            "description": "Инструменты для повышения продуктивности: закладки, калькуляторы и утилиты."
        }
    ]
    
    # Создаем заголовок страницы
    try:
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
                                "text": {"content": "🚀 CompanyOS - Business Management System"}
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
                                "text": {"content": "Полноценная система управления бизнесом с 16 связанными базами данных, настраиваемым Dashboard и автоматизированными процессами."}
                            }
                        ]
                    }
                },
                {
                    "object": "block", 
                    "type": "callout",
                    "callout": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "🎯 Эта система превращает ваш Notion в полноценную платформу управления бизнесом с CRM, Project Management, HR и Financial модулями."}
                            }
                        ],
                        "icon": {"emoji": "🌟"}
                    }
                },
                {
                    "object": "block",
                    "type": "divider", 
                    "divider": {}
                }
            ]
        )
        print("✅ Создан главный заголовок CompanyOS")
    except Exception as e:
        print(f"❌ Ошибка создания заголовка: {e}")
        return False
    
    # Создаем разделы
    created_sections = 0
    for section in sections:
        if create_page_section(parent_page_id, section["title"], section["emoji"], section["description"]):
            created_sections += 1
    
    print(f"✅ Создано разделов: {created_sections}/{len(sections)}")
    return created_sections == len(sections)

def add_database_to_section(parent_page_id, section_emoji, db_title, db_id, description):
    """Добавляет ссылку на базу данных в соответствующий раздел"""
    try:
        notion.blocks.children.append(
            block_id=parent_page_id,
            children=[
                {
                    "object": "block",
                    "type": "paragraph",
                    "paragraph": {
                        "rich_text": [
                            {
                                "type": "text", 
                                "text": {"content": f"{section_emoji} "},
                                "annotations": {"bold": True}
                            },
                            {
                                "type": "mention",
                                "mention": {
                                    "type": "database",
                                    "database": {"id": db_id}
                                }
                            },
                            {
                                "type": "text",
                                "text": {"content": f" - {description}"}
                            }
                        ]
                    }
                }
            ]
        )
        print(f"✅ Добавлена ссылка на БД: {db_title}")
        return True
    except Exception as e:
        print(f"❌ Ошибка добавления ссылки на БД {db_title}: {e}")
        return False

def create_sample_data_section(parent_page_id):
    """Создает раздел с примерами данных"""
    try:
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
                                "text": {"content": "📋 Примеры данных"}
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
                                "text": {"content": "Система автоматически создала примеры данных для демонстрации функциональности. Вы можете изменить или удалить их по мере заполнения реальными данными."}
                            }
                        ]
                    }
                },
                {
                    "object": "block",
                    "type": "to_do",
                    "to_do": {
                        "rich_text": [
                            {
                                "type": "text", 
                                "text": {"content": "Добавить сотрудников команды в Employees Enhanced"}
                            }
                        ],
                        "checked": False
                    }
                },
                {
                    "object": "block",
                    "type": "to_do",
                    "to_do": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "Создать первых клиентов в Clients"}
                            }
                        ],
                        "checked": False
                    }
                },
                {
                    "object": "block", 
                    "type": "to_do",
                    "to_do": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {"content": "Настроить виджеты Dashboard под ваши потребности"}
                            }
                        ],
                        "checked": False
                    }
                }
            ]
        )
        print("✅ Создан раздел примеров данных")
        return True
    except Exception as e:
        print(f"❌ Ошибка создания раздела примеров: {e}")
        return False 