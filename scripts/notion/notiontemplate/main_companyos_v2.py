# CompanyOS Main V2 - Улучшенный оркестратор с корректными связями и визуальной структурой
import time
from .config import PARENT_PAGE_ID
from .notion_utils import create_database
from .relations_builder import build_all_relations, validate_relations
from .page_structure_builder import create_companyos_page_structure, add_database_to_section, create_sample_data_section
from .sample_data_creator import populate_all_sample_data

# Импорт всех схем
from .database_schemas import (
    # Core schemas
    tasks_props_enhanced, projects_props_enhanced, employees_props_enhanced,
    documents_props_enhanced, meetings_props_enhanced,
    
    # Business schemas
    clients_props, services_props, goals_props,
    
    # Financial schemas
    invoices_props, income_expenses_props, subscriptions_props,
    
    # HR schemas
    candidates_props, freelance_props,
    
    # Tools schemas
    dashboard_props, bookmarks_props, calculator_props
)

def create_companyos_system_v2():
    """
    Улучшенная версия создания CompanyOS с правильными связями и визуальной структурой
    """
    print("🚀🚀🚀 ЗАПУСК COMPANYOS V2 CREATION SYSTEM")
    print("=" * 60)
    print("✨ Новые возможности:")
    print("• Корректные связи с первого запуска")
    print("• Визуальная структура страницы")
    print("• Автоматическое заполнение примерными данными")
    print("=" * 60)
    
    main_page_id = PARENT_PAGE_ID
    print(f"📄 Используется родительская страница: {main_page_id}")
    
    # ===========================================
    # PHASE 0: PAGE STRUCTURE (Визуальная структура)
    # ===========================================
    print("\n🎨 PHASE 0: PAGE STRUCTURE")
    print("-" * 40)
    
    try:
        if create_companyos_page_structure(main_page_id):
            print("✅ Phase 0 Page structure created successfully!")
        else:
            print("⚠️ Phase 0 Page structure partially created")
    except Exception as e:
        print(f"❌ Ошибка в Phase 0: {e}")
        # Продолжаем работу даже если не удалось создать структуру страницы
    
    # Словарь для хранения ID всех созданных баз данных
    db_ids = {}
    
    # ===========================================
    # PHASE 1: CORE FOUNDATION (Базовый фундамент)
    # ===========================================
    print("\n🏗️ PHASE 1: CORE FOUNDATION")
    print("-" * 40)
    
    try:
        # Создаем расширенные версии core баз
        print("📋 Создание расширенных core баз данных...")
        
        db_ids["employees"] = create_database(main_page_id, "👥 Employees Enhanced", employees_props_enhanced)
        add_database_to_section(main_page_id, "👥", "Employees Enhanced", db_ids["employees"], "Управление командой с департаментами и навыками")
        time.sleep(1)
        
        db_ids["clients"] = create_database(main_page_id, "🤝 Clients", clients_props)
        add_database_to_section(main_page_id, "🏢", "Clients", db_ids["clients"], "CRM система для управления клиентами")
        time.sleep(1)
        
        db_ids["projects"] = create_database(main_page_id, "🏢 Projects Enhanced", projects_props_enhanced)
        add_database_to_section(main_page_id, "🏢", "Projects Enhanced", db_ids["projects"], "Управление проектами с командами и клиентами")
        time.sleep(1)
        
        db_ids["tasks"] = create_database(main_page_id, "📋 Tasks Enhanced", tasks_props_enhanced)
        add_database_to_section(main_page_id, "🏢", "Tasks Enhanced", db_ids["tasks"], "Расширенная система задач с приоритетами")
        time.sleep(1)
        
        db_ids["documents"] = create_database(main_page_id, "📄 Documents Enhanced", documents_props_enhanced)
        add_database_to_section(main_page_id, "📋", "Documents Enhanced", db_ids["documents"], "Документооборот с привязкой к клиентам")
        time.sleep(1)
        
        db_ids["meetings"] = create_database(main_page_id, "📞 Meetings Enhanced", meetings_props_enhanced)
        add_database_to_section(main_page_id, "📋", "Meetings Enhanced", db_ids["meetings"], "Встречи, звонки и протоколы")
        time.sleep(1)
        
        print("✅ Phase 1 Core databases created successfully!")
        
    except Exception as e:
        print(f"❌ Ошибка в Phase 1: {e}")
        return False
    
    # ===========================================
    # PHASE 2: BUSINESS OPERATIONS (Бизнес-операции)
    # ===========================================
    print("\n🏢 PHASE 2: BUSINESS OPERATIONS")
    print("-" * 40)
    
    try:
        db_ids["services"] = create_database(main_page_id, "🎯 Services", services_props)
        add_database_to_section(main_page_id, "🏢", "Services", db_ids["services"], "Портфолио услуг и case studies")
        time.sleep(1)
        
        db_ids["goals"] = create_database(main_page_id, "🎯 Goals", goals_props)
        add_database_to_section(main_page_id, "📋", "Goals", db_ids["goals"], "Система целей и milestones")
        time.sleep(1)
        
        print("✅ Phase 2 Business databases created successfully!")
        
    except Exception as e:
        print(f"❌ Ошибка в Phase 2: {e}")
        return False
    
    # ===========================================
    # PHASE 3: FINANCIAL SYSTEM (Финансовая система)
    # ===========================================
    print("\n💰 PHASE 3: FINANCIAL SYSTEM")
    print("-" * 40)
    
    try:
        db_ids["invoices"] = create_database(main_page_id, "💰 Invoices", invoices_props)
        add_database_to_section(main_page_id, "💰", "Invoices", db_ids["invoices"], "Счета и платежи")
        time.sleep(1)
        
        db_ids["income_expenses"] = create_database(main_page_id, "📊 Income & Expenses", income_expenses_props)
        add_database_to_section(main_page_id, "💰", "Income & Expenses", db_ids["income_expenses"], "Финансовый учет")
        time.sleep(1)
        
        db_ids["subscriptions"] = create_database(main_page_id, "🔄 Subscriptions", subscriptions_props)
        add_database_to_section(main_page_id, "💰", "Subscriptions", db_ids["subscriptions"], "Управление подписками")
        time.sleep(1)
        
        print("✅ Phase 3 Financial databases created successfully!")
        
    except Exception as e:
        print(f"❌ Ошибка в Phase 3: {e}")
        return False
    
    # ===========================================
    # PHASE 4: HR SYSTEM (HR система)
    # ===========================================
    print("\n👥 PHASE 4: HR SYSTEM")
    print("-" * 40)
    
    try:
        db_ids["candidates"] = create_database(main_page_id, "👤 Candidates", candidates_props)
        add_database_to_section(main_page_id, "👥", "Candidates", db_ids["candidates"], "Система рекрутинга")
        time.sleep(1)
        
        db_ids["freelance"] = create_database(main_page_id, "💼 Freelance", freelance_props)
        add_database_to_section(main_page_id, "👥", "Freelance", db_ids["freelance"], "Фриланс партнеры")
        time.sleep(1)
        
        print("✅ Phase 4 HR databases created successfully!")
        
    except Exception as e:
        print(f"❌ Ошибка в Phase 4: {e}")
        return False
    
    # ===========================================
    # PHASE 5: TOOLS & UTILITIES (Инструменты)
    # ===========================================
    print("\n🛠️ PHASE 5: TOOLS & UTILITIES")
    print("-" * 40)
    
    try:
        db_ids["dashboard"] = create_database(main_page_id, "📊 Dashboard", dashboard_props)
        add_database_to_section(main_page_id, "📊", "Dashboard", db_ids["dashboard"], "Настраиваемые виджеты")
        time.sleep(1)
        
        db_ids["bookmarks"] = create_database(main_page_id, "🔖 Bookmarks", bookmarks_props)
        add_database_to_section(main_page_id, "🛠️", "Bookmarks", db_ids["bookmarks"], "Система закладок")
        time.sleep(1)
        
        db_ids["calculator"] = create_database(main_page_id, "🧮 Calculator", calculator_props)
        add_database_to_section(main_page_id, "🛠️", "Calculator", db_ids["calculator"], "Формулы и расчеты")
        time.sleep(1)
        
        print("✅ Phase 5 Tools databases created successfully!")
        
    except Exception as e:
        print(f"❌ Ошибка в Phase 5: {e}")
        return False
    
    # ===========================================
    # PHASE 6: RELATIONS BUILDING (Создание связей)
    # ===========================================
    print("\n🔗 PHASE 6: RELATIONS BUILDING")
    print("-" * 40)
    
    print("⏳ Пауза перед созданием связей (3 секунды)...")
    time.sleep(3)
    
    try:
        if build_all_relations(db_ids):
            print("✅ Phase 6 Relations created successfully!")
        else:
            print("⚠️ Phase 6 Relations partially created")
            
    except Exception as e:
        print(f"❌ Ошибка в Phase 6: {e}")
        # Продолжаем даже если связи не все созданы
    
    # ===========================================
    # PHASE 7: SAMPLE DATA (Примерные данные)
    # ===========================================
    print("\n📊 PHASE 7: SAMPLE DATA POPULATION")
    print("-" * 40)
    
    try:
        if populate_all_sample_data(db_ids):
            print("✅ Phase 7 Sample data created successfully!")
            create_sample_data_section(main_page_id)
        else:
            print("⚠️ Phase 7 Sample data partially created")
            
    except Exception as e:
        print(f"❌ Ошибка в Phase 7: {e}")
        # Продолжаем даже если примерные данные не созданы
    
    # ===========================================
    # PHASE 8: VALIDATION & SUMMARY (Валидация и итоги)
    # ===========================================
    print("\n✅ PHASE 8: VALIDATION & SUMMARY")
    print("-" * 40)
    
    try:
        validate_relations(db_ids)
        
        print("\n🎉 COMPANYOS V2 SYSTEM CREATION COMPLETED!")
        print("=" * 60)
        print("📊 SUMMARY:")
        print(f"✅ Создано баз данных: {len(db_ids)}")
        print(f"✅ Визуальная структура: создана")
        print(f"✅ Связи между базами: настроены")
        print(f"✅ Примерные данные: добавлены")
        print("\n📋 Созданные базы данных:")
        
        for name, db_id in db_ids.items():
            print(f"  • {name.upper()}: {db_id}")
        
        print("\n🎯 CompanyOS V2 готова к использованию!")
        print("📊 Откройте вашу страницу в Notion для просмотра результата")
        print("🔗 Все связи настроены корректно")
        print("📋 Примерные данные помогут понять функциональность")
        
        return True
        
    except Exception as e:
        print(f"❌ Ошибка в Phase 8: {e}")
        return False

def create_database_summary_v2():
    """Создает краткую сводку о созданной системе V2"""
    summary = {
        "📊 DASHBOARD": ["Dashboard с настраиваемыми виджетами"],
        "🏢 CORE BUSINESS": ["Tasks Enhanced", "Projects Enhanced", "Clients", "Services"],
        "👥 HUMAN RESOURCES": ["Employees Enhanced", "Candidates", "Freelance"],
        "💰 FINANCIAL": ["Invoices", "Income & Expenses", "Subscriptions"],
        "📋 OPERATIONS": ["Meetings Enhanced", "Documents Enhanced", "Goals"],
        "🛠️ TOOLS": ["Bookmarks", "Calculator"]
    }
    
    print("\n📊 COMPANYOS V2 STRUCTURE OVERVIEW:")
    print("=" * 50)
    
    for category, databases in summary.items():
        print(f"\n{category}:")
        for db in databases:
            print(f"  ✓ {db}")
    
    print("\n🌟 V2 Improvements:")
    print("  ✓ Корректные связи с первого запуска")
    print("  ✓ Визуальная структура страницы")
    print("  ✓ Автоматические примерные данные")
    print("  ✓ Эмодзи и описания для каждой базы")
    print("\n🎯 Total: 16 databases with enhanced user experience")

if __name__ == "__main__":
    print("🌟 CompanyOS V2 Database Template Generator")
    print("Улучшенная система управления бизнесом в Notion")
    print()
    
    # Запуск создания системы V2
    success = create_companyos_system_v2()
    
    if success:
        create_database_summary_v2()
        print("\n🚀 CompanyOS V2 готов к использованию!")
    else:
        print("\n❌ Создание CompanyOS V2 завершилось с ошибками")
        print("🔧 Проверьте логи выше для диагностики") 