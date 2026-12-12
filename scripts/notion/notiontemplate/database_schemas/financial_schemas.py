# Financial Database Schemas - Финансовые базы данных
# Invoices, Income_Expenses, Subscriptions

# 💰 INVOICES (Новая база)
invoices_props = {
    "Invoice Number": {"title": {}},
    "Issue Date": {"date": {}},
    "Amount": {"number": {"format": "dollar"}},
    "Currency": {"select": {"options": [
        {"name": "USD"}, {"name": "EUR"}, {"name": "UAH"}, {"name": "GBP"}
    ]}},
    "Payment Type": {"select": {"options": [
        {"name": "Bank Transfer"}, {"name": "Card"}, {"name": "Crypto"}, {"name": "Cash"}
    ]}},
    "Status": {"select": {"options": [
        {"name": "Draft"}, {"name": "Sent"}, {"name": "Paid"}, {"name": "Overdue"}, {"name": "Cancelled"}
    ]}},
    "Due Date": {"date": {}},
    "Paid Date": {"date": {}},
    "Tax Rate": {"number": {"format": "percent"}},
    "Tax Amount": {"number": {"format": "dollar"}},
    "Total Amount": {"number": {"format": "dollar"}},
    "Notes": {"rich_text": {}},
    # Relations добавляются динамически:
    # "Client": {"relation": {"database_id": clients_db_id, "single_property": {}}},
    # "Project": {"relation": {"database_id": projects_db_id}}
}

# 📊 INCOME_EXPENSES (Новая база)
income_expenses_props = {
    "Description": {"title": {}},
    "Date": {"date": {}},
    "Type": {"select": {"options": [{"name": "Income"}, {"name": "Expense"}]}},
    "Category": {"select": {"options": [
        {"name": "Project Payment"}, {"name": "Salary"}, {"name": "Office Rent"}, 
        {"name": "Software"}, {"name": "Marketing"}, {"name": "Equipment"},
        {"name": "Travel"}, {"name": "Training"}, {"name": "Other"}
    ]}},
    "Amount": {"number": {"format": "dollar"}},
    "Currency": {"select": {"options": [
        {"name": "USD"}, {"name": "EUR"}, {"name": "UAH"}, {"name": "GBP"}
    ]}},
    "Payment Method": {"select": {"options": [
        {"name": "Bank Transfer"}, {"name": "Card"}, {"name": "Cash"}, {"name": "Crypto"}
    ]}},
    "Receipt": {"files": {}},
    "Tax Deductible": {"checkbox": {}},
    "Notes": {"rich_text": {}},
    # Relations добавляются динамически:
    # "Invoice": {"relation": {"database_id": invoices_db_id}},
    # "Project": {"relation": {"database_id": projects_db_id}},
    # "Client": {"relation": {"database_id": clients_db_id}}
}

# 🔄 SUBSCRIPTIONS (Новая база)
subscriptions_props = {
    "Service Name": {"title": {}},
    "Cost": {"number": {"format": "dollar"}},
    "Currency": {"select": {"options": [
        {"name": "USD"}, {"name": "EUR"}, {"name": "UAH"}, {"name": "GBP"}
    ]}},
    "Billing Period": {"select": {"options": [
        {"name": "Monthly"}, {"name": "Quarterly"}, {"name": "Yearly"}, {"name": "One-time"}
    ]}},
    "Start Date": {"date": {}},
    "End Date": {"date": {}},
    "Next Payment": {"date": {}},
    "Status": {"select": {"options": [
        {"name": "Active"}, {"name": "Paused"}, {"name": "Cancelled"}, {"name": "Expired"}
    ]}},
    "Category": {"select": {"options": [
        {"name": "Software"}, {"name": "Hosting"}, {"name": "Design Tools"},
        {"name": "Analytics"}, {"name": "Marketing"}, {"name": "Communication"}
    ]}},
    "URL": {"url": {}},
    "Login": {"rich_text": {}},
    "Notes": {"rich_text": {}},
    "Auto Renewal": {"checkbox": {}},
    # Relations добавляются динамически:
    # "Assigned To": {"relation": {"database_id": employees_db_id}},
    # "Project": {"relation": {"database_id": projects_db_id}}
} 