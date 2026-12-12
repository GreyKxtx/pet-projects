# Tools Database Schemas - Инструменты
# Dashboard, Bookmarks, Calculator

# 📊 DASHBOARD (Новая база)
dashboard_props = {
    "Widget Name": {"title": {}},
    "Widget Type": {"select": {"options": [
        {"name": "My Tasks"}, {"name": "Active Employees"}, 
        {"name": "Temp Employees"}, {"name": "All Tasks"},
        {"name": "Projects List"}, {"name": "Upcoming Meetings"},
        {"name": "Recent Invoices"}, {"name": "Goals Progress"},
        {"name": "Financial Summary"}, {"name": "Team Performance"}
    ]}},
    "Data Source": {"select": {"options": [
        {"name": "Tasks"}, {"name": "Projects"}, {"name": "Employees"}, 
        {"name": "Meetings"}, {"name": "Invoices"}, {"name": "Goals"},
        {"name": "Clients"}, {"name": "Income_Expenses"}
    ]}},
    "Position": {"number": {}},
    "Size": {"select": {"options": [
        {"name": "Small"}, {"name": "Medium"}, {"name": "Large"}
    ]}},
    "Menu Group": {"select": {"options": [
        {"name": "Dashboard"}, {"name": "HR"}, {"name": "Business"}, 
        {"name": "Finance"}, {"name": "Operations"}, {"name": "Tools"}
    ]}},
    "Filter Config": {"rich_text": {}},
    "Active": {"checkbox": {}},
    "Sort Order": {"number": {}},
    "Refresh Rate": {"select": {"options": [
        {"name": "Real-time"}, {"name": "5 min"}, {"name": "15 min"}, 
        {"name": "1 hour"}, {"name": "Manual"}
    ]}},
    "Color Theme": {"select": {"options": [
        {"name": "Blue"}, {"name": "Green"}, {"name": "Orange"}, 
        {"name": "Purple"}, {"name": "Red"}, {"name": "Gray"}
    ]}},
    "Description": {"rich_text": {}},
    "Last Updated": {"last_edited_time": {}}
}

# 🔖 BOOKMARKS (Новая база)
bookmarks_props = {
    "Title": {"title": {}},
    "URL": {"url": {}},
    "Category": {"select": {"options": [
        {"name": "Development"}, {"name": "Design"}, {"name": "Business"}, 
        {"name": "Learning"}, {"name": "Tools"}, {"name": "Documentation"},
        {"name": "Inspiration"}, {"name": "News"}
    ]}},
    "Tags": {"multi_select": {"options": [
        {"name": "Frontend"}, {"name": "Backend"}, {"name": "DevOps"}, 
        {"name": "Design"}, {"name": "Management"}, {"name": "Marketing"},
        {"name": "AI/ML"}, {"name": "API"}, {"name": "Tutorial"}
    ]}},
    "Description": {"rich_text": {}},
    "Priority": {"select": {"options": [
        {"name": "High"}, {"name": "Medium"}, {"name": "Low"}
    ]}},
    "Status": {"select": {"options": [
        {"name": "To Read"}, {"name": "Reading"}, {"name": "Completed"}, {"name": "Archived"}
    ]}},
    "Added Date": {"created_time": {}},
    "Last Accessed": {"date": {}},
    "Rating": {"select": {"options": [
        {"name": "⭐"}, {"name": "⭐⭐"}, {"name": "⭐⭐⭐"}, 
        {"name": "⭐⭐⭐⭐"}, {"name": "⭐⭐⭐⭐⭐"}
    ]}},
    "Notes": {"rich_text": {}},
    # Relations добавляются динамически:
    # "Added By": {"relation": {"database_id": employees_db_id}}
}

# 🧮 CALCULATOR (Новая база)
calculator_props = {
    "Formula Name": {"title": {}},
    "Description": {"rich_text": {}},
    "Category": {"select": {"options": [
        {"name": "Project Costing"}, {"name": "Time Tracking"}, 
        {"name": "Financial"}, {"name": "HR"}, {"name": "Business Metrics"},
        {"name": "Performance"}, {"name": "Conversion"}
    ]}},
    "Formula": {"rich_text": {}},
    "Input Parameters": {"rich_text": {}},
    "Output Format": {"rich_text": {}},
    "Example": {"rich_text": {}},
    "Use Cases": {"rich_text": {}},
    "Complexity": {"select": {"options": [
        {"name": "Simple"}, {"name": "Medium"}, {"name": "Complex"}
    ]}},
    "Status": {"select": {"options": [
        {"name": "Active"}, {"name": "Testing"}, {"name": "Deprecated"}
    ]}},
    "Version": {"number": {}},
    "Created Date": {"created_time": {}},
    "Last Modified": {"last_edited_time": {}},
    # Relations добавляются динамически:
    # "Created By": {"relation": {"database_id": employees_db_id}}
} 