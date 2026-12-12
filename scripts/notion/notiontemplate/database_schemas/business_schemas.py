# Business Database Schemas - Бизнес базы данных
# Clients, Services, Goals

# 🤝 CLIENTS (Новая база)
clients_props = {
    "Name": {"title": {}},
    "Contact Person": {"rich_text": {}},
    "Type": {"select": {"options": [{"name": "Individual"}, {"name": "Company"}]}},
    "Address": {"rich_text": {}},
    "Phone": {"phone_number": {}},
    "Email": {"email": {}},
    "Industry": {"select": {"options": [
        {"name": "Technology"}, {"name": "Finance"}, {"name": "Healthcare"},
        {"name": "E-commerce"}, {"name": "Education"}, {"name": "Other"}
    ]}},
    "Company Size": {"select": {"options": [
        {"name": "Startup"}, {"name": "Small (1-50)"}, {"name": "Medium (51-250)"},
        {"name": "Large (250+)"}, {"name": "Enterprise (1000+)"}
    ]}},
    "Status": {"select": {"options": [
        {"name": "Lead"}, {"name": "Active"}, {"name": "Inactive"}, {"name": "Archived"}
    ]}},
    # Relations добавляются динамически:
    # "Contracts": {"relation": {"database_id": documents_db_id}},
    # "Projects": {"relation": {"database_id": projects_db_id}}
}

# 🎯 SERVICES (Новая база)
services_props = {
    "Name": {"title": {}},
    "Description": {"rich_text": {}},
    "Category": {"select": {"options": [
        {"name": "Web Development"}, {"name": "Mobile Development"}, 
        {"name": "Design"}, {"name": "Consulting"}, {"name": "DevOps"},
        {"name": "QA Testing"}, {"name": "Data Analysis"}
    ]}},
    "Status": {"select": {"options": [{"name": "Active"}, {"name": "Archived"}]}},
    "Rate": {"number": {"format": "dollar"}},
    "Rate Type": {"select": {"options": [
        {"name": "Hourly"}, {"name": "Fixed"}, {"name": "Monthly"}
    ]}},
    "SLA": {"rich_text": {}},
    "Technologies": {"multi_select": {"options": [
        {"name": "React"}, {"name": "Vue.js"}, {"name": "Node.js"},
        {"name": "Python"}, {"name": "PHP"}, {"name": "Mobile Apps"}
    ]}},
    # Relations добавляются динамически:
    # "Case Studies": {"relation": {"database_id": projects_db_id}},
    # "Responsible": {"relation": {"database_id": employees_db_id}}
}

# 🎯 GOALS (Новая база)
goals_props = {
    "Goal Name": {"title": {}},
    "Description": {"rich_text": {}},
    "Deadline": {"date": {}},
    "Status": {"select": {"options": [
        {"name": "Planning"}, {"name": "In Progress"}, {"name": "Achieved"}, 
        {"name": "Failed"}, {"name": "Postponed"}
    ]}},
    "Progress": {"number": {"format": "percent"}},
    "Success Metric": {"rich_text": {}},
    "Priority": {"select": {"options": [
        {"name": "Low"}, {"name": "Medium"}, {"name": "High"}
    ]}},
    "Category": {"select": {"options": [
        {"name": "Revenue"}, {"name": "Growth"}, {"name": "Product"},
        {"name": "Team"}, {"name": "Process"}, {"name": "Quality"}
    ]}},
    "Target Value": {"number": {}},
    "Current Value": {"number": {}},
    # Relations добавляются динамически:
    # "Project": {"relation": {"database_id": projects_db_id}},
    # "Responsible": {"relation": {"database_id": employees_db_id}}
} 