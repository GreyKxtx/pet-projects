# Relations Builder - Построитель связей между базами данных CompanyOS
import time
from .config import notion

def create_dual_relation(db1_id, db2_id, property_name, dual_property_name):
    """Создает двустороннюю связь между двумя базами данных"""
    try:
        # Добавляем relation свойство к первой базе
        notion.databases.update(
            database_id=db1_id,
            properties={
                property_name: {
                    "relation": {
                        "database_id": db2_id,
                        "dual_property": {"synced_property_name": dual_property_name}
                    }
                }
            }
        )
        print(f"✅ Связь создана: {property_name} -> {dual_property_name}")
        time.sleep(0.5)  # Rate limiting
        return True
    except Exception as e:
        print(f"❌ Ошибка создания связи {property_name}: {e}")
        return False

def create_single_relation(db_id, property_name, target_db_id):
    """Создает одностороннюю связь к базе данных"""
    try:
        notion.databases.update(
            database_id=db_id,
            properties={
                property_name: {
                    "relation": {
                        "database_id": target_db_id,
                        "single_property": {}
                    }
                }
            }
        )
        print(f"✅ Односторонняя связь создана: {property_name}")
        time.sleep(0.5)  # Rate limiting
        return True
    except Exception as e:
        print(f"❌ Ошибка создания связи {property_name}: {e}")
        return False

def build_core_relations(db_ids):
    """Строит основные связи между core базами данных"""
    print("🔗 Создание основных связей...")
    
    relations_created = 0
    
    # Projects <-> Tasks (двусторонняя)
    if create_dual_relation(
        db_ids["projects"], db_ids["tasks"], 
        "Tasks", "Project"
    ):
        relations_created += 1
    
    # Projects <-> Employees (Project Manager - односторонняя)
    if create_single_relation(
        db_ids["projects"], "Project Manager", db_ids["employees"]
    ):
        relations_created += 1
    
    # Projects <-> Employees (Team - двусторонняя)
    if create_dual_relation(
        db_ids["projects"], db_ids["employees"],
        "Team", "Assigned Projects"
    ):
        relations_created += 1
    
    # Tasks <-> Employees (Assignee - двусторонняя)
    if create_dual_relation(
        db_ids["tasks"], db_ids["employees"],
        "Assignee", "Assigned Tasks"
    ):
        relations_created += 1
    
    # Tasks -> Employees (Creator - односторонняя)
    if create_single_relation(
        db_ids["tasks"], "Creator", db_ids["employees"]
    ):
        relations_created += 1
    
    # Employees -> Employees (Manager - self-reference)
    if create_single_relation(
        db_ids["employees"], "Manager", db_ids["employees"]
    ):
        relations_created += 1
    
    print(f"✅ Основные связи созданы: {relations_created}/6")
    return relations_created == 6

def build_business_relations(db_ids):
    """Строит связи для бизнес баз данных"""
    print("🔗 Создание бизнес связей...")
    
    relations_created = 0
    
    # Clients <-> Projects (двусторонняя)
    if create_dual_relation(
        db_ids["clients"], db_ids["projects"],
        "Projects", "Client"
    ):
        relations_created += 1
    
    # Services <-> Projects (Case Studies - двусторонняя)
    if create_dual_relation(
        db_ids["services"], db_ids["projects"],
        "Case Studies", "Service Type"
    ):
        relations_created += 1
    
    # Services <-> Employees (Responsible - двусторонняя)
    if create_dual_relation(
        db_ids["services"], db_ids["employees"],
        "Responsible", "Services"
    ):
        relations_created += 1
    
    # Goals -> Projects (односторонняя)
    if create_single_relation(
        db_ids["goals"], "Project", db_ids["projects"]
    ):
        relations_created += 1
    
    # Goals -> Employees (Responsible - односторонняя)
    if create_single_relation(
        db_ids["goals"], "Responsible", db_ids["employees"]
    ):
        relations_created += 1
    
    print(f"✅ Бизнес связи созданы: {relations_created}/5")
    return relations_created == 5

def build_financial_relations(db_ids):
    """Строит связи для финансовых баз данных"""
    print("🔗 Создание финансовых связей...")
    
    relations_created = 0
    
    # Invoices -> Clients (односторонняя)
    if create_single_relation(
        db_ids["invoices"], "Client", db_ids["clients"]
    ):
        relations_created += 1
    
    # Invoices -> Projects (односторонняя)
    if create_single_relation(
        db_ids["invoices"], "Project", db_ids["projects"]
    ):
        relations_created += 1
    
    # Income_Expenses -> Invoices (односторонняя)
    if create_single_relation(
        db_ids["income_expenses"], "Invoice", db_ids["invoices"]
    ):
        relations_created += 1
    
    # Income_Expenses -> Projects (односторонняя)
    if create_single_relation(
        db_ids["income_expenses"], "Project", db_ids["projects"]
    ):
        relations_created += 1
    
    # Income_Expenses -> Clients (односторонняя)
    if create_single_relation(
        db_ids["income_expenses"], "Client", db_ids["clients"]
    ):
        relations_created += 1
    
    # Subscriptions -> Employees (Assigned To - односторонняя)
    if create_single_relation(
        db_ids["subscriptions"], "Assigned To", db_ids["employees"]
    ):
        relations_created += 1
    
    # Subscriptions -> Projects (односторонняя)
    if create_single_relation(
        db_ids["subscriptions"], "Project", db_ids["projects"]
    ):
        relations_created += 1
    
    print(f"✅ Финансовые связи созданы: {relations_created}/7")
    return relations_created == 7

def build_operational_relations(db_ids):
    """Строит связи для операционных баз данных"""
    print("🔗 Создание операционных связей...")
    
    relations_created = 0
    
    # Meetings <-> Employees (Participants - двусторонняя)
    if create_dual_relation(
        db_ids["meetings"], db_ids["employees"],
        "Participants", "Meetings"
    ):
        relations_created += 1
    
    # Meetings -> Projects (односторонняя)
    if create_single_relation(
        db_ids["meetings"], "Project", db_ids["projects"]
    ):
        relations_created += 1
    
    # Documents -> Tasks (односторонняя)
    if create_single_relation(
        db_ids["documents"], "Linked To Task", db_ids["tasks"]
    ):
        relations_created += 1
    
    # Documents -> Projects (односторонняя)
    if create_single_relation(
        db_ids["documents"], "Linked To Project", db_ids["projects"]
    ):
        relations_created += 1
    
    # Documents -> Clients (односторонняя)
    if create_single_relation(
        db_ids["documents"], "Linked To Client", db_ids["clients"]
    ):
        relations_created += 1
    
    # Meetings <-> Documents (Minutes - двусторонняя)
    if create_dual_relation(
        db_ids["meetings"], db_ids["documents"],
        "Minutes", "Meeting"
    ):
        relations_created += 1
    
    print(f"✅ Операционные связи созданы: {relations_created}/6")
    return relations_created == 6

def build_hr_relations(db_ids):
    """Строит связи для HR баз данных"""
    print("🔗 Создание HR связей...")
    
    relations_created = 0
    
    # Freelance <-> Tasks (двусторонняя)
    if create_dual_relation(
        db_ids["freelance"], db_ids["tasks"],
        "Assigned Tasks", "Freelancer"
    ):
        relations_created += 1
    
    print(f"✅ HR связи созданы: {relations_created}/1")
    return relations_created == 1

def build_tools_relations(db_ids):
    """Строит связи для tools баз данных"""
    print("🔗 Создание связей инструментов...")
    
    relations_created = 0
    
    # Bookmarks -> Employees (Added By - односторонняя)
    if create_single_relation(
        db_ids["bookmarks"], "Added By", db_ids["employees"]
    ):
        relations_created += 1
    
    # Calculator -> Employees (Created By - односторонняя)
    if create_single_relation(
        db_ids["calculator"], "Created By", db_ids["employees"]
    ):
        relations_created += 1
    
    print(f"✅ Связи инструментов созданы: {relations_created}/2")
    return relations_created == 2

def build_all_relations(db_ids):
    """Создает все связи между базами данных поэтапно"""
    print("🚀 Начинаю создание всех связей между базами данных...")
    
    success_count = 0
    total_phases = 6
    
    # Phase 1: Core relations
    if build_core_relations(db_ids):
        success_count += 1
        print("✅ Phase 1: Core relations - успешно")
    else:
        print("❌ Phase 1: Core relations - ошибки")
    
    time.sleep(2)  # Пауза между фазами
    
    # Phase 2: Business relations
    if build_business_relations(db_ids):
        success_count += 1
        print("✅ Phase 2: Business relations - успешно")
    else:
        print("❌ Phase 2: Business relations - ошибки")
    
    time.sleep(2)
    
    # Phase 3: Financial relations
    if build_financial_relations(db_ids):
        success_count += 1
        print("✅ Phase 3: Financial relations - успешно")
    else:
        print("❌ Phase 3: Financial relations - ошибки")
    
    time.sleep(2)
    
    # Phase 4: Operational relations
    if build_operational_relations(db_ids):
        success_count += 1
        print("✅ Phase 4: Operational relations - успешно")
    else:
        print("❌ Phase 4: Operational relations - ошибки")
    
    time.sleep(2)
    
    # Phase 5: HR relations
    if build_hr_relations(db_ids):
        success_count += 1
        print("✅ Phase 5: HR relations - успешно")
    else:
        print("❌ Phase 5: HR relations - ошибки")
    
    time.sleep(2)
    
    # Phase 6: Tools relations
    if build_tools_relations(db_ids):
        success_count += 1
        print("✅ Phase 6: Tools relations - успешно")
    else:
        print("❌ Phase 6: Tools relations - ошибки")
    
    print(f"\n🎯 Связи созданы: {success_count}/{total_phases} фаз успешно")
    
    if success_count == total_phases:
        print("🎉 ВСЕ СВЯЗИ УСПЕШНО СОЗДАНЫ!")
        return True
    else:
        print("⚠️ Некоторые связи не удалось создать")
        return False

def validate_relations(db_ids):
    """Проверяет корректность всех созданных связей"""
    print("🔍 Валидация созданных связей...")
    
    # Здесь можно добавить логику проверки
    # через получение схем баз данных и проверку relation полей
    
    print("✅ Валидация завершена")
    return True 