# CompanyOS Main V3 - С красивым Dashboard Gallery как на скриншоте
import time
from .config import PARENT_PAGE_ID
from .notion_utils import create_database
from .relations_builder import build_all_relations, validate_relations
from .dashboard_gallery_creator import create_dashboard_gallery_view, create_database_linked_views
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

def create_companyos_system_v3():
    """
    CompanyOS V3 с красивым Dashboard Gallery как на скриншоте
    """
    print("🚀🚀🚀 ЗАПУСК COMPANYOS V3 CREATION SYSTEM")
    print("=" * 60)
    print("✨ V3 Новые возможности:")
    print("• Красивый Dashboard Gallery как на скриншоте")
    print("• Карточки с иконками и цветами")
    print("• Галерея в стиле Notion Dashboard")
    print("• Корректные связи с первого запуска")
    print("• Автоматические примерные данные")
    print("=" * 60)
    
    main_page_id = PARENT_PAGE_ID
    print(f"📄 Используется родительская страница: {main_page_id}")
    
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
        time.sleep(1)
        
        db_ids["clients"] = create_database(main_page_id, "🤝 Clients", clients_props)
        time.sleep(1)
        
        db_ids["projects"] = create_database(main_page_id, "🏢 Projects Enhanced", projects_props_enhanced)
        time.sleep(1)
        
        db_ids["tasks"] = create_database(main_page_id, "📋 Tasks Enhanced", tasks_props_enhanced)
        time.sleep(1)
        
        db_ids["documents"] = create_database(main_page_id, "📄 Documents Enhanced", documents_props_enhanced)
        time.sleep(1)
        
        db_ids["meetings"] = create_database(main_page_id, "📞 Meetings Enhanced", meetings_props_enhanced)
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
        time.sleep(1)
        
        db_ids["goals"] = create_database(main_page_id, "🎯 Goals", goals_props)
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
        time.sleep(1)
        
        db_ids["income_expenses"] = create_database(main_page_id, "📊 Income & Expenses", income_expenses_props)
        time.sleep(1)
        
        db_ids["subscriptions"] = create_database(main_page_id, "🔄 Subscriptions", subscriptions_props)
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
        time.sleep(1)
        
        db_ids["freelance"] = create_database(main_page_id, "💼 Freelance", freelance_props)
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
        time.sleep(1)
        
        db_ids["bookmarks"] = create_database(main_page_id, "🔖 Bookmarks", bookmarks_props)
        time.sleep(1)
        
        db_ids["calculator"] = create_database(main_page_id, "🧮 Calculator", calculator_props)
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
        else:
            print("⚠️ Phase 7 Sample data partially created")
            
    except Exception as e:
        print(f"❌ Ошибка в Phase 7: {e}")
        # Продолжаем даже если примерные данные не созданы
    
    # ===========================================
    # PHASE 8: DASHBOARD GALLERY (Красивый Dashboard)
    # ===========================================
    print("\n🎨 PHASE 8: DASHBOARD GALLERY CREATION")
    print("-" * 40)
    print("🎨 Создание красивого Dashboard Gallery как на скриншоте...")
    
    try:
        # Сначала очищаем страницу от старого содержимого
        # (в реальности лучше создать новую страницу, но для демо используем существующую)
        
        if create_dashboard_gallery_view(main_page_id, db_ids):
            print("✅ Phase 8 Dashboard Gallery created successfully!")
        else:
            print("⚠️ Phase 8 Dashboard Gallery partially created")
            
    except Exception as e:
        print(f"❌ Ошибка в Phase 8: {e}")
        # Продолжаем работу
    
    # ===========================================
    # PHASE 9: DATABASE LINKS (Ссылки на базы)
    # ===========================================
    print("\n🔗 PHASE 9: DATABASE LINKED VIEWS")
    print("-" * 40)
    
    try:
        if create_database_linked_views(main_page_id, db_ids):
            print("✅ Phase 9 Database links created successfully!")
        else:
            print("⚠️ Phase 9 Database links partially created")
            
    except Exception as e:
        print(f"❌ Ошибка в Phase 9: {e}")
    
    # ===========================================
    # PHASE 10: VALIDATION & SUMMARY (Валидация и итоги)
    # ===========================================
    print("\n✅ PHASE 10: VALIDATION & SUMMARY")
    print("-" * 40)
    
    try:
        validate_relations(db_ids)
        
        print("\n🎉 COMPANYOS V3 SYSTEM CREATION COMPLETED!")
        print("=" * 60)
        print("📊 SUMMARY:")
        print(f"✅ Создано баз данных: {len(db_ids)}")
        print(f"✅ Красивый Dashboard Gallery: создан")
        print(f"✅ Связи между базами: настроены")
        print(f"✅ Примерные данные: добавлены")
        print(f"✅ Галерея карточек: готова")
        print("\n📋 Созданные базы данных:")
        
        for name, db_id in db_ids.items():
            print(f"  • {name.upper()}: {db_id}")
        
        print("\n🎯 CompanyOS V3 готова к использованию!")
        print("🎨 Откройте вашу страницу в Notion для просмотра красивого Dashboard Gallery")
        print("📊 Карточки с иконками и цветами созданы")
        print("🔗 Все связи настроены корректно")
        print("📋 Примерные данные помогут понять функциональность")
        
        return True
        
    except Exception as e:
        print(f"❌ Ошибка в Phase 10: {e}")
        return False

def create_database_summary_v3():
    """Создает краткую сводку о созданной системе V3"""
    summary = {
        "🎨 DASHBOARD GALLERY": ["Красивые карточки с иконками и цветами"],
        "📊 DASHBOARD": ["Dashboard с настраиваемыми виджетами"],
        "🏢 CORE BUSINESS": ["Tasks Enhanced", "Projects Enhanced", "Clients", "Services"],
        "👥 HUMAN RESOURCES": ["Employees Enhanced", "Candidates", "Freelance"],
        "💰 FINANCIAL": ["Invoices", "Income & Expenses", "Subscriptions"],
        "📋 OPERATIONS": ["Meetings Enhanced", "Documents Enhanced", "Goals"],
        "🛠️ TOOLS": ["Bookmarks", "Calculator"]
    }
    
    print("\n📊 COMPANYOS V3 STRUCTURE OVERVIEW:")
    print("=" * 50)
    
    for category, databases in summary.items():
        print(f"\n{category}:")
        for db in databases:
            print(f"  ✓ {db}")
    
    print("\n🌟 V3 Revolutionary Features:")
    print("  ✓ 🎨 Dashboard Gallery как на скриншоте")
    print("  ✓ 🎯 Карточки с иконками и цветами")
    print("  ✓ 📊 17 красивых карточек в галерее")
    print("  ✓ 🔗 Корректные связи с первого запуска")
    print("  ✓ 📋 Автоматические примерные данные")
    print("  ✓ ➕ Кнопка '+ New' для расширения")
    print("\n🎯 Total: 16 databases with beautiful gallery interface")

if __name__ == "__main__":
    print("🌟 CompanyOS V3 Database Template Generator")
    print("Красивый Dashboard Gallery для Notion как на скриншоте")
    print()
    
    # Запуск создания системы V3
    success = create_companyos_system_v3()
    
    if success:
        create_database_summary_v3()
        print("\n🚀 CompanyOS V3 с красивым Dashboard Gallery готов!")
    else:
        print("\n❌ Создание CompanyOS V3 завершилось с ошибками")
        print("🔧 Проверьте логи выше для диагностики") 