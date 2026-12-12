# Sample Data Creator - Создание примерных данных для демонстрации CompanyOS
import time
from datetime import datetime, timedelta
from .config import notion

def create_sample_employees(db_id):
    """Создает примерных сотрудников"""
    employees = [
        {
            "Name": {"title": [{"text": {"content": "Александр Иванов"}}]},
            "Email": {"email": "alex@company.com"},
            "Role": {"select": {"name": "CEO"}},
            "Department": {"select": {"name": "Management"}},
            "Type": {"select": {"name": "Permanent"}},
            "Skills": {"multi_select": [{"name": "Management"}, {"name": "Python"}]},
            "Status": {"select": {"name": "Active"}}
        },
        {
            "Name": {"title": [{"text": {"content": "Мария Петрова"}}]},
            "Email": {"email": "maria@company.com"},
            "Role": {"select": {"name": "Developer"}},
            "Department": {"select": {"name": "Engineering"}},
            "Type": {"select": {"name": "Permanent"}},
            "Skills": {"multi_select": [{"name": "JavaScript"}, {"name": "React"}]},
            "Status": {"select": {"name": "Active"}}
        },
        {
            "Name": {"title": [{"text": {"content": "Анна Дизайнер"}}]},
            "Email": {"email": "anna@company.com"},
            "Role": {"select": {"name": "Designer"}},
            "Department": {"select": {"name": "Design"}},
            "Type": {"select": {"name": "Temporary"}},
            "Skills": {"multi_select": [{"name": "Design"}]},
            "Status": {"select": {"name": "Active"}}
        }
    ]
    
    created_count = 0
    for employee in employees:
        try:
            notion.pages.create(parent={"database_id": db_id}, properties=employee)
            created_count += 1
            time.sleep(0.5)
        except Exception as e:
            print(f"❌ Ошибка создания сотрудника: {e}")
    
    print(f"✅ Создано примерных сотрудников: {created_count}/3")
    return created_count

def create_sample_clients(db_id):
    """Создает примерных клиентов"""
    clients = [
        {
            "Name": {"title": [{"text": {"content": "TechStart Inc"}}]},
            "Contact Person": {"rich_text": [{"text": {"content": "Джон Смит"}}]},
            "Type": {"select": {"name": "Company"}},
            "Email": {"email": "john@techstart.com"},
            "Industry": {"select": {"name": "Technology"}},
            "Company Size": {"select": {"name": "Medium (51-250)"}},
            "Status": {"select": {"name": "Active"}}
        },
        {
            "Name": {"title": [{"text": {"content": "Creative Agency"}}]},
            "Contact Person": {"rich_text": [{"text": {"content": "Эмили Джонсон"}}]},
            "Type": {"select": {"name": "Company"}},
            "Email": {"email": "emily@creative.com"},
            "Industry": {"select": {"name": "E-commerce"}},
            "Company Size": {"select": {"name": "Small (1-50)"}},
            "Status": {"select": {"name": "Active"}}
        }
    ]
    
    created_count = 0
    for client in clients:
        try:
            notion.pages.create(parent={"database_id": db_id}, properties=client)
            created_count += 1
            time.sleep(0.5)
        except Exception as e:
            print(f"❌ Ошибка создания клиента: {e}")
    
    print(f"✅ Создано примерных клиентов: {created_count}/2")
    return created_count

def create_sample_projects(db_id):
    """Создает примерные проекты"""
    tomorrow = datetime.now() + timedelta(days=1)
    next_month = datetime.now() + timedelta(days=30)
    
    projects = [
        {
            "Name": {"title": [{"text": {"content": "Разработка веб-приложения"}}]},
            "Description": {"rich_text": [{"text": {"content": "Создание современного веб-приложения для управления проектами"}}]},
            "Start Date": {"date": {"start": datetime.now().isoformat()}},
            "Deadline": {"date": {"start": next_month.isoformat()}},
            "Budget": {"number": 50000},
            "Status": {"select": {"name": "Active"}}
        },
        {
            "Name": {"title": [{"text": {"content": "Дизайн мобильного приложения"}}]},
            "Description": {"rich_text": [{"text": {"content": "UX/UI дизайн для мобильного приложения iOS и Android"}}]},
            "Start Date": {"date": {"start": tomorrow.isoformat()}},
            "Deadline": {"date": {"start": (datetime.now() + timedelta(days=45)).isoformat()}},
            "Budget": {"number": 25000},
            "Status": {"select": {"name": "Planning"}}
        }
    ]
    
    created_count = 0
    for project in projects:
        try:
            notion.pages.create(parent={"database_id": db_id}, properties=project)
            created_count += 1
            time.sleep(0.5)
        except Exception as e:
            print(f"❌ Ошибка создания проекта: {e}")
    
    print(f"✅ Создано примерных проектов: {created_count}/2")
    return created_count

def create_sample_tasks(db_id):
    """Создает примерные задачи"""
    tomorrow = datetime.now() + timedelta(days=1)
    next_week = datetime.now() + timedelta(days=7)
    
    tasks = [
        {
            "Name": {"title": [{"text": {"content": "Настройка среды разработки"}}]},
            "Description": {"rich_text": [{"text": {"content": "Установка и настройка всех необходимых инструментов разработки"}}]},
            "Priority": {"select": {"name": "High"}},
            "Status": {"select": {"name": "In Progress"}},
            "Due Date": {"date": {"start": tomorrow.isoformat()}},
            "Progress": {"number": 75}
        },
        {
            "Name": {"title": [{"text": {"content": "Создание макетов интерфейса"}}]},
            "Description": {"rich_text": [{"text": {"content": "Разработка wireframes и mockups для основных экранов"}}]},
            "Priority": {"select": {"name": "Medium"}},
            "Status": {"select": {"name": "To Do"}},
            "Due Date": {"date": {"start": next_week.isoformat()}},
            "Progress": {"number": 0}
        },
        {
            "Name": {"title": [{"text": {"content": "Исследование пользователей"}}]},
            "Description": {"rich_text": [{"text": {"content": "Проведение интервью с целевой аудиторией"}}]},
            "Priority": {"select": {"name": "High"}},
            "Status": {"select": {"name": "Done"}},
            "Progress": {"number": 100}
        }
    ]
    
    created_count = 0
    for task in tasks:
        try:
            notion.pages.create(parent={"database_id": db_id}, properties=task)
            created_count += 1
            time.sleep(0.5)
        except Exception as e:
            print(f"❌ Ошибка создания задачи: {e}")
    
    print(f"✅ Создано примерных задач: {created_count}/3")
    return created_count

def create_sample_goals(db_id):
    """Создает примерные цели"""
    next_quarter = datetime.now() + timedelta(days=90)
    
    goals = [
        {
            "Goal Name": {"title": [{"text": {"content": "Увеличить выручку на 30%"}}]},
            "Description": {"rich_text": [{"text": {"content": "Достичь роста выручки на 30% по сравнению с предыдущим кварталом"}}]},
            "Deadline": {"date": {"start": next_quarter.isoformat()}},
            "Status": {"select": {"name": "In Progress"}},
            "Progress": {"number": 45},
            "Priority": {"select": {"name": "High"}},
            "Category": {"select": {"name": "Revenue"}},
            "Target Value": {"number": 100000},
            "Current Value": {"number": 45000}
        },
        {
            "Goal Name": {"title": [{"text": {"content": "Нанять 5 новых разработчиков"}}]},
            "Description": {"rich_text": [{"text": {"content": "Расширить команду разработки для ускорения выпуска продуктов"}}]},
            "Deadline": {"date": {"start": (datetime.now() + timedelta(days=60)).isoformat()}},
            "Status": {"select": {"name": "Planning"}},
            "Progress": {"number": 20},
            "Priority": {"select": {"name": "Medium"}},
            "Category": {"select": {"name": "Team"}},
            "Target Value": {"number": 5},
            "Current Value": {"number": 1}
        }
    ]
    
    created_count = 0
    for goal in goals:
        try:
            notion.pages.create(parent={"database_id": db_id}, properties=goal)
            created_count += 1
            time.sleep(0.5)
        except Exception as e:
            print(f"❌ Ошибка создания цели: {e}")
    
    print(f"✅ Создано примерных целей: {created_count}/2")
    return created_count

def create_sample_dashboard_widgets(db_id):
    """Создает примерные виджеты для Dashboard"""
    widgets = [
        {
            "Widget Name": {"title": [{"text": {"content": "Мои задачи"}}]},
            "Widget Type": {"select": {"name": "My Tasks"}},
            "Data Source": {"select": {"name": "Tasks"}},
            "Position": {"number": 1},
            "Size": {"select": {"name": "Medium"}},
            "Menu Group": {"select": {"name": "Dashboard"}},
            "Active": {"checkbox": True},
            "Sort Order": {"number": 1},
            "Color Theme": {"select": {"name": "Blue"}}
        },
        {
            "Widget Name": {"title": [{"text": {"content": "Активные сотрудники"}}]},
            "Widget Type": {"select": {"name": "Active Employees"}},
            "Data Source": {"select": {"name": "Employees"}},
            "Position": {"number": 2},
            "Size": {"select": {"name": "Small"}},
            "Menu Group": {"select": {"name": "HR"}},
            "Active": {"checkbox": True},
            "Sort Order": {"number": 2},
            "Color Theme": {"select": {"name": "Green"}}
        },
        {
            "Widget Name": {"title": [{"text": {"content": "Список проектов"}}]},
            "Widget Type": {"select": {"name": "Projects List"}},
            "Data Source": {"select": {"name": "Projects"}},
            "Position": {"number": 3},
            "Size": {"select": {"name": "Large"}},
            "Menu Group": {"select": {"name": "Business"}},
            "Active": {"checkbox": True},
            "Sort Order": {"number": 3},
            "Color Theme": {"select": {"name": "Purple"}}
        }
    ]
    
    created_count = 0
    for widget in widgets:
        try:
            notion.pages.create(parent={"database_id": db_id}, properties=widget)
            created_count += 1
            time.sleep(0.5)
        except Exception as e:
            print(f"❌ Ошибка создания виджета: {e}")
    
    print(f"✅ Создано примерных виджетов: {created_count}/3")
    return created_count

def populate_all_sample_data(db_ids):
    """Заполняет все базы данных примерными данными"""
    print("📊 Начинаю заполнение баз данных примерными данными...")
    
    sample_functions = {
        "employees": create_sample_employees,
        "clients": create_sample_clients,
        "projects": create_sample_projects,
        "tasks": create_sample_tasks,
        "goals": create_sample_goals,
        "dashboard": create_sample_dashboard_widgets
    }
    
    total_created = 0
    for db_name, func in sample_functions.items():
        if db_name in db_ids:
            print(f"\n📋 Заполнение {db_name}...")
            try:
                created = func(db_ids[db_name])
                total_created += created
            except Exception as e:
                print(f"❌ Ошибка заполнения {db_name}: {e}")
    
    print(f"\n✅ Всего создано примерных записей: {total_created}")
    print("🎯 Примерные данные помогут вам понять функциональность системы")
    
    return total_created > 0 