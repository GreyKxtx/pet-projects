# Fix Relations Script - Исправление связей в созданной CompanyOS системе
from notiontemplate.relations_builder import build_all_relations

# ID созданных баз данных (из вывода системы)
db_ids = {
    "employees": "247d1ead-0350-819e-9c51-f2105e6ffbe1",
    "clients": "247d1ead-0350-811c-bf47-e25c2c5255f9", 
    "projects": "247d1ead-0350-81a2-82b1-fed654183689",
    "tasks": "247d1ead-0350-81a0-946d-df978c9357e4",
    "documents": "247d1ead-0350-815e-a6f3-f2628ac485c9",
    "meetings": "247d1ead-0350-8130-bcc4-cc5f34a650e0",
    "services": "247d1ead-0350-819a-a0d6-c44daf253aa5",
    "goals": "247d1ead-0350-811c-9ce1-e2c70fb35dcb",
    "invoices": "247d1ead-0350-813a-b9d4-d45b2b2d093a",
    "income_expenses": "247d1ead-0350-81ec-b9a9-c857dd2892a9",
    "subscriptions": "247d1ead-0350-813a-9128-d73c7d054ce6",
    "candidates": "247d1ead-0350-81ca-a361-c4b8cda993d7",
    "freelance": "247d1ead-0350-81c4-a56a-d03f51847fa2",
    "dashboard": "247d1ead-0350-81bc-859e-e15c657372e0",
    "bookmarks": "247d1ead-0350-8189-b805-f085135200d6",
    "calculator": "247d1ead-0350-8189-b991-df91adf094ed"
}

if __name__ == "__main__":
    print("🔧 Исправление связей в CompanyOS...")
    print("=" * 50)
    
    success = build_all_relations(db_ids)
    
    if success:
        print("\n🎉 ВСЕ СВЯЗИ УСПЕШНО ИСПРАВЛЕНЫ!")
        print("✅ CompanyOS теперь полностью функциональна")
    else:
        print("\n⚠️ Некоторые связи все еще имеют проблемы")
        print("🔧 Проверьте логи выше для диагностики")
    
    print("\n📊 CompanyOS готова к использованию!")
    print("🔗 Проверьте ваши базы данных в Notion") 