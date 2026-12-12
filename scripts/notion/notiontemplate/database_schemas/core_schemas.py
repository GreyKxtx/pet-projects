# Core Database Schemas - Расширенные версии существующих баз данных
# Tasks, Projects, Employees, Documents, Meetings

# 📋 TASKS (Расширенная версия)
tasks_props_enhanced = {
    "Name": {"title": {}},
    "Description": {"rich_text": {}},
    # Relations добавляются динамически в main_companyos.py:
    # "Project": {"relation": {"database_id": projects_db_id}},
    # "Assignee": {"relation": {"database_id": employees_db_id}},
    # "Creator": {"relation": {"database_id": employees_db_id}},
    "Priority": {"select": {"options": [
        {"name": "Low"}, {"name": "Medium"}, {"name": "High"}, {"name": "Critical"}
    ]}},
    "Status": {"select": {"options": [
        {"name": "To Do"}, {"name": "In Progress"}, {"name": "Review"}, {"name": "Done"}
    ]}},
    "Due Date": {"date": {}},
    "Progress": {"number": {"format": "percent"}},
    "Created Date": {"created_time": {}},
    "Closed Date": {"date": {}}
}

# 🏢 PROJECTS (Расширенная версия)  
projects_props_enhanced = {
    "Name": {"title": {}},
    # "Client": {"relation": {"database_id": clients_db_id}},
    "Description": {"rich_text": {}},
    "Start Date": {"date": {}},
    "End Date": {"date": {}},
    "Deadline": {"date": {}},
    "Budget": {"number": {"format": "dollar"}},
    "Status": {"select": {"options": [
        {"name": "Planning"}, {"name": "Active"}, {"name": "On Hold"}, 
        {"name": "Completed"}, {"name": "Cancelled"}
    ]}},
    # "Project Manager": {"relation": {"database_id": employees_db_id, "single_property": {}}},
    # "Team": {"relation": {"database_id": employees_db_id}},
    # "Tasks": {"relation": {"database_id": tasks_db_id}}
}

# 👥 EMPLOYEES (Расширенная версия)
employees_props_enhanced = {
    "Name": {"title": {}},
    "Email": {"email": {}},
    "Role": {"select": {"options": [
        {"name": "Developer"}, {"name": "Manager"}, {"name": "Designer"}, 
        {"name": "QA"}, {"name": "DevOps"}, {"name": "CEO"}, {"name": "CTO"},
        {"name": "Product Manager"}, {"name": "Marketing"}, {"name": "Sales"}
    ]}},
    "Department": {"select": {"options": [
        {"name": "Engineering"}, {"name": "Design"}, {"name": "Management"}, 
        {"name": "HR"}, {"name": "Finance"}, {"name": "Marketing"}, {"name": "Sales"}
    ]}},
    # "Manager": {"relation": {"database_id": "employees_db_id", "single_property": {}}},
    "Type": {"select": {"options": [{"name": "Permanent"}, {"name": "Temporary"}]}},
    "Start Date": {"date": {}},
    "End Date": {"date": {}},
    "Skills": {"multi_select": {"options": [
        {"name": "Python"}, {"name": "JavaScript"}, {"name": "React"}, 
        {"name": "Node.js"}, {"name": "Design"}, {"name": "Management"},
        {"name": "DevOps"}, {"name": "Marketing"}, {"name": "Sales"}
    ]}},
    "Portfolio": {"url": {}},
    "Status": {"select": {"options": [{"name": "Active"}, {"name": "Inactive"}]}}
}

# 📞 MEETINGS (Расширенная версия)
meetings_props_enhanced = {
    "Name": {"title": {}},
    "Date & Time": {"date": {}},
    "Type": {"select": {"options": [
        {"name": "Online"}, {"name": "Offline"}, {"name": "Phone Call"}
    ]}},
    "Topic": {"rich_text": {}},
    # "Participants": {"relation": {"database_id": employees_db_id}},
    # "Project": {"relation": {"database_id": projects_db_id}},
    # "Minutes": {"relation": {"database_id": documents_db_id}}
}

# 📄 DOCUMENTS (Расширенная версия)
documents_props_enhanced = {
    "Name": {"title": {}},
    "Type": {"select": {"options": [
        {"name": "Contract"}, {"name": "Report"}, {"name": "Specification"},
        {"name": "Invoice"}, {"name": "Meeting Minutes"}, {"name": "Proposal"}
    ]}},
    # "Linked To Task": {"relation": {"database_id": tasks_db_id}},
    # "Linked To Project": {"relation": {"database_id": projects_db_id}},
    # "Linked To Client": {"relation": {"database_id": clients_db_id}},
    "Version": {"number": {}},
    "Upload Date": {"created_time": {}},
    "File": {"files": {}}
} 