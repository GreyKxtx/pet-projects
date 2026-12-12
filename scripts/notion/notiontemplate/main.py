from .config import PARENT_PAGE_ID
from .database_schemas import employees_props, projects_props, tasks_props, documents_props, meetings_props
from .notion_utils import create_database

if __name__ == "__main__":
    main_page_id = PARENT_PAGE_ID
    print("Используется родительская страница:", main_page_id)

    employees_db_id = create_database(main_page_id, "Employees", employees_props)
    projects_db_id = create_database(main_page_id, "Projects", projects_props)

    # Добавляем связи в tasks_props
    from copy import deepcopy
    tasks_props_full = deepcopy(tasks_props)
    tasks_props_full["Project"] = {"relation": {
        "database_id": projects_db_id,
        "dual_property": {"synced_property_name": "Tasks"}
    }}
    tasks_props_full["Assignee"] = {"relation": {
        "database_id": employees_db_id,
        "dual_property": {"synced_property_name": "Assigned Tasks"}
    }}
    tasks_db_id = create_database(main_page_id, "Tasks", tasks_props_full)

    # Добавляем связи в documents_props
    documents_props_full = deepcopy(documents_props)
    documents_props_full["Linked To Task"] = {"relation": {"database_id": tasks_db_id, "dual_property": {"synced_property_name": "Documents"}}}
    documents_props_full["Linked To Project"] = {"relation": {"database_id": projects_db_id, "dual_property": {"synced_property_name": "Documents"}}}
    documents_props_full["Linked To Employee"] = {"relation": {"database_id": employees_db_id, "dual_property": {"synced_property_name": "Documents"}}}
    documents_db_id = create_database(main_page_id, "Documents", documents_props_full)

    # Добавляем связи в meetings_props
    meetings_props_full = deepcopy(meetings_props)
    meetings_props_full["Participants"] = {"relation": {"database_id": employees_db_id, "dual_property": {"synced_property_name": "Meetings"}}}
    meetings_props_full["Project"] = {"relation": {"database_id": projects_db_id, "dual_property": {"synced_property_name": "Meetings"}}}
    meetings_props_full["Minutes (Document)"] = {"relation": {"database_id": documents_db_id, "dual_property": {"synced_property_name": "Meetings"}}}
    meetings_db_id = create_database(main_page_id, "Meetings", meetings_props_full)

    print("✅ Все базы данных успешно созданы.")
