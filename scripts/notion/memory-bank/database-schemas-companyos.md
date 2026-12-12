# CompanyOS Database Schemas - Детальные схемы всех 16 баз

## 1. 📋 TASKS (Расширенная)
```python
tasks_props = {
    "Name": {"title": {}},
    "Description": {"rich_text": {}},
    # Relations - добавляются динамически:
    # "Project": {"relation": {"database_id": projects_db_id}},
    # "Assignee": {"relation": {"database_id": employees_db_id}},
    "Creator": {"relation": {"database_id": "employees_db_id"}},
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
```

## 2. 🏢 PROJECTS (Расширенная)
```python
projects_props = {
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
```

## 3. 👥 EMPLOYEES (Расширенная)
```python
employees_props = {
    "Name": {"title": {}},
    "Email": {"email": {}},
    "Role": {"select": {"options": [
        {"name": "Developer"}, {"name": "Manager"}, {"name": "Designer"}, 
        {"name": "QA"}, {"name": "DevOps"}, {"name": "CEO"}, {"name": "CTO"}
    ]}},
    "Department": {"select": {"options": [
        {"name": "Engineering"}, {"name": "Design"}, {"name": "Management"}, 
        {"name": "HR"}, {"name": "Finance"}
    ]}},
    # "Manager": {"relation": {"database_id": "employees_db_id", "single_property": {}}},
    "Type": {"select": {"options": [{"name": "Permanent"}, {"name": "Temporary"}]}},
    "Start Date": {"date": {}},
    "End Date": {"date": {}},
    "Skills": {"multi_select": {"options": [
        {"name": "Python"}, {"name": "JavaScript"}, {"name": "React"}, 
        {"name": "Node.js"}, {"name": "Design"}, {"name": "Management"}
    ]}},
    "Portfolio": {"url": {}},
    "Status": {"select": {"options": [{"name": "Active"}, {"name": "Inactive"}]}}
}
```

## 4. 🤝 CLIENTS (Новая)
```python
clients_props = {
    "Name": {"title": {}},
    "Contact Person": {"rich_text": {}},
    "Type": {"select": {"options": [{"name": "Individual"}, {"name": "Company"}]}},
    "Address": {"rich_text": {}},
    "Phone": {"phone_number": {}},
    "Email": {"email": {}},
    # "Contracts": {"relation": {"database_id": documents_db_id}},
    # "Projects": {"relation": {"database_id": projects_db_id}}
}
```

## 5. 📞 MEETINGS (Расширенная)
```python
meetings_props = {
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
```

## 6. 📄 DOCUMENTS (Расширенная)
```python
documents_props = {
    "Name": {"title": {}},
    "Type": {"select": {"options": [
        {"name": "Contract"}, {"name": "Report"}, {"name": "Specification"},
        {"name": "Invoice"}, {"name": "Meeting Minutes"}
    ]}},
    # "Linked To Task": {"relation": {"database_id": tasks_db_id}},
    # "Linked To Project": {"relation": {"database_id": projects_db_id}},
    # "Linked To Client": {"relation": {"database_id": clients_db_id}},
    "Version": {"number": {}},
    "Upload Date": {"created_time": {}},
    "File": {"files": {}}
}
```

## 7. 👤 CANDIDATES (Новая)
```python
candidates_props = {
    "Name": {"title": {}},
    "Email": {"email": {}},
    "Phone": {"phone_number": {}},
    "Position": {"select": {"options": [
        {"name": "Developer"}, {"name": "Designer"}, {"name": "Manager"}, 
        {"name": "QA"}, {"name": "DevOps"}
    ]}},
    "Stage": {"select": {"options": [
        {"name": "Applied"}, {"name": "Phone Screen"}, {"name": "Interview"}, 
        {"name": "Technical Test"}, {"name": "Offer"}, {"name": "Hired"}, {"name": "Rejected"}
    ]}},
    "Skills": {"multi_select": {"options": [
        {"name": "Python"}, {"name": "JavaScript"}, {"name": "React"}, 
        {"name": "Node.js"}, {"name": "Design"}
    ]}},
    "Portfolio": {"url": {}},
    "Resume": {"files": {}},
    "Notes": {"rich_text": {}},
    "Last Contact Date": {"date": {}}
}
```

## 8. 🎯 SERVICES (Новая)
```python
services_props = {
    "Name": {"title": {}},
    "Description": {"rich_text": {}},
    "Category": {"select": {"options": [
        {"name": "Web Development"}, {"name": "Mobile Development"}, 
        {"name": "Design"}, {"name": "Consulting"}, {"name": "DevOps"}
    ]}},
    "Status": {"select": {"options": [{"name": "Active"}, {"name": "Archived"}]}},
    # "Case Studies": {"relation": {"database_id": projects_db_id}},
    "Rate": {"number": {"format": "dollar"}},
    "SLA": {"rich_text": {}},
    # "Responsible": {"relation": {"database_id": employees_db_id}}
}
```

## 9. 💰 INVOICES (Новая)
```python
invoices_props = {
    "Invoice Number": {"title": {}},
    "Issue Date": {"date": {}},
    # "Client": {"relation": {"database_id": clients_db_id, "single_property": {}}},
    "Amount": {"number": {"format": "dollar"}},
    "Currency": {"select": {"options": [
        {"name": "USD"}, {"name": "EUR"}, {"name": "UAH"}
    ]}},
    "Payment Type": {"select": {"options": [
        {"name": "Bank Transfer"}, {"name": "Card"}, {"name": "Crypto"}
    ]}},
    "Status": {"select": {"options": [
        {"name": "Draft"}, {"name": "Sent"}, {"name": "Paid"}, {"name": "Overdue"}
    ]}},
    # "Project": {"relation": {"database_id": projects_db_id}},
    "Due Date": {"date": {}}
}
```

## 10. 📊 INCOME_EXPENSES (Новая)
```python
income_expenses_props = {
    "Description": {"title": {}},
    "Date": {"date": {}},
    "Type": {"select": {"options": [{"name": "Income"}, {"name": "Expense"}]}},
    "Category": {"select": {"options": [
        {"name": "Project Payment"}, {"name": "Salary"}, {"name": "Office Rent"}, 
        {"name": "Software"}, {"name": "Marketing"}, {"name": "Other"}
    ]}},
    "Amount": {"number": {"format": "dollar"}},
    # "Invoice": {"relation": {"database_id": invoices_db_id}},
    # "Project": {"relation": {"database_id": projects_db_id}},
    # "Client": {"relation": {"database_id": clients_db_id}}
}
```

## 11. 🔄 SUBSCRIPTIONS (Новая)
```python
subscriptions_props = {
    "Service Name": {"title": {}},
    "Cost": {"number": {"format": "dollar"}},
    "Billing Period": {"select": {"options": [
        {"name": "Monthly"}, {"name": "Quarterly"}, {"name": "Yearly"}
    ]}},
    "Start Date": {"date": {}},
    "Next Payment": {"date": {}},
    "Status": {"select": {"options": [
        {"name": "Active"}, {"name": "Paused"}, {"name": "Cancelled"}
    ]}},
    # "Assigned To": {"relation": {"database_id": employees_db_id}},
    # "Project": {"relation": {"database_id": projects_db_id}},
    "URL": {"url": {}},
    "Notes": {"rich_text": {}}
}
```

## 12. 🎯 GOALS (Новая)
```python
goals_props = {
    "Goal Name": {"title": {}},
    "Description": {"rich_text": {}},
    "Deadline": {"date": {}},
    # "Project": {"relation": {"database_id": projects_db_id}},
    # "Responsible": {"relation": {"database_id": employees_db_id}},
    "Status": {"select": {"options": [
        {"name": "Planning"}, {"name": "In Progress"}, {"name": "Achieved"}, 
        {"name": "Failed"}, {"name": "Postponed"}
    ]}},
    "Progress": {"number": {"format": "percent"}},
    "Success Metric": {"rich_text": {}},
    "Priority": {"select": {"options": [
        {"name": "Low"}, {"name": "Medium"}, {"name": "High"}
    ]}}
}
```

## 13. 🔖 BOOKMARKS (Новая)
```python
bookmarks_props = {
    "Title": {"title": {}},
    "URL": {"url": {}},
    "Category": {"select": {"options": [
        {"name": "Development"}, {"name": "Design"}, {"name": "Business"}, 
        {"name": "Learning"}, {"name": "Tools"}
    ]}},
    "Tags": {"multi_select": {"options": [
        {"name": "Frontend"}, {"name": "Backend"}, {"name": "DevOps"}, 
        {"name": "Design"}, {"name": "Management"}
    ]}},
    "Description": {"rich_text": {}},
    "Added Date": {"created_time": {}},
    # "Added By": {"relation": {"database_id": employees_db_id}}
}
```

## 14. 🧮 CALCULATOR (Новая)
```python
calculator_props = {
    "Formula Name": {"title": {}},
    "Description": {"rich_text": {}},
    "Category": {"select": {"options": [
        {"name": "Project Costing"}, {"name": "Time Tracking"}, 
        {"name": "Financial"}, {"name": "HR"}
    ]}},
    "Formula": {"rich_text": {}},
    "Input Parameters": {"rich_text": {}},
    "Output Format": {"rich_text": {}},
    "Example": {"rich_text": {}},
    "Created Date": {"created_time": {}},
    # "Created By": {"relation": {"database_id": employees_db_id}}
}
```

## 15. 💼 FREELANCE (Новая)
```python
freelance_props = {
    "Platform Name": {"title": {}},
    "Account Username": {"rich_text": {}},
    "Contact Person": {"rich_text": {}},
    "Phone": {"phone_number": {}},
    "Email": {"email": {}},
    "Platform": {"select": {"options": [
        {"name": "Upwork"}, {"name": "Fiverr"}, {"name": "Freelancer"}, 
        {"name": "Direct Contact"}, {"name": "Referral"}
    ]}},
    "Status": {"select": {"options": [
        {"name": "Active"}, {"name": "Inactive"}, {"name": "Blocked"}
    ]}},
    "Hourly Rate": {"number": {"format": "dollar"}},
    # "Assigned Tasks": {"relation": {"database_id": tasks_db_id}},
    "Notes": {"rich_text": {}},
    "Last Contact": {"date": {}}
}
```

## 16. 📊 DASHBOARD (Новая)
```python
dashboard_props = {
    "Widget Name": {"title": {}},
    "Widget Type": {"select": {"options": [
        {"name": "My Tasks"}, {"name": "Active Employees"}, {"name": "Temp Employees"},
        {"name": "All Tasks"}, {"name": "Projects List"}, {"name": "Upcoming Meetings"},
        {"name": "Recent Invoices"}, {"name": "Goals Progress"}
    ]}},
    "Data Source": {"select": {"options": [
        {"name": "Tasks"}, {"name": "Projects"}, {"name": "Employees"}, 
        {"name": "Meetings"}, {"name": "Invoices"}, {"name": "Goals"}
    ]}},
    "Position": {"number": {}},
    "Size": {"select": {"options": [
        {"name": "Small"}, {"name": "Medium"}, {"name": "Large"}
    ]}},
    "Filter": {"rich_text": {}},
    "Active": {"checkbox": {}},
    "Last Updated": {"last_edited_time": {}}
}
```

---
*Все 16 схем баз данных готовы для реализации*
