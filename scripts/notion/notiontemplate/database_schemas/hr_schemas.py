# HR Database Schemas - HR базы данных
# Candidates, Freelance

# 👤 CANDIDATES (Новая база)
candidates_props = {
    "Name": {"title": {}},
    "Email": {"email": {}},
    "Phone": {"phone_number": {}},
    "Position": {"select": {"options": [
        {"name": "Developer"}, {"name": "Designer"}, {"name": "Manager"}, 
        {"name": "QA"}, {"name": "DevOps"}, {"name": "Product Manager"},
        {"name": "Marketing"}, {"name": "Sales"}
    ]}},
    "Stage": {"select": {"options": [
        {"name": "Applied"}, {"name": "Phone Screen"}, {"name": "Interview"}, 
        {"name": "Technical Test"}, {"name": "Final Interview"}, {"name": "Offer"}, 
        {"name": "Hired"}, {"name": "Rejected"}
    ]}},
    "Skills": {"multi_select": {"options": [
        {"name": "Python"}, {"name": "JavaScript"}, {"name": "React"}, 
        {"name": "Node.js"}, {"name": "Design"}, {"name": "Management"},
        {"name": "DevOps"}, {"name": "Marketing"}, {"name": "Sales"}
    ]}},
    "Experience Level": {"select": {"options": [
        {"name": "Junior"}, {"name": "Middle"}, {"name": "Senior"}, {"name": "Lead"}
    ]}},
    "Salary Expectation": {"number": {"format": "dollar"}},
    "Portfolio": {"url": {}},
    "Resume": {"files": {}},
    "Notes": {"rich_text": {}},
    "Source": {"select": {"options": [
        {"name": "LinkedIn"}, {"name": "Job Board"}, {"name": "Referral"}, 
        {"name": "Direct Application"}, {"name": "Recruiter"}
    ]}},
    "Last Contact Date": {"date": {}},
    "Available From": {"date": {}},
    "Rating": {"select": {"options": [
        {"name": "⭐"}, {"name": "⭐⭐"}, {"name": "⭐⭐⭐"}, 
        {"name": "⭐⭐⭐⭐"}, {"name": "⭐⭐⭐⭐⭐"}
    ]}}
}

# 💼 FREELANCE (Новая база)
freelance_props = {
    "Platform Name": {"title": {}},
    "Account Username": {"rich_text": {}},
    "Contact Person": {"rich_text": {}},
    "Phone": {"phone_number": {}},
    "Email": {"email": {}},
    "Platform": {"select": {"options": [
        {"name": "Upwork"}, {"name": "Fiverr"}, {"name": "Freelancer"}, 
        {"name": "Toptal"}, {"name": "Direct Contact"}, {"name": "Referral"}
    ]}},
    "Status": {"select": {"options": [
        {"name": "Active"}, {"name": "Inactive"}, {"name": "Blocked"}, {"name": "Prospect"}
    ]}},
    "Skills": {"multi_select": {"options": [
        {"name": "Python"}, {"name": "JavaScript"}, {"name": "React"}, 
        {"name": "Node.js"}, {"name": "Design"}, {"name": "Content Writing"},
        {"name": "Marketing"}, {"name": "Translation"}
    ]}},
    "Hourly Rate": {"number": {"format": "dollar"}},
    "Currency": {"select": {"options": [
        {"name": "USD"}, {"name": "EUR"}, {"name": "UAH"}, {"name": "GBP"}
    ]}},
    "Rating": {"select": {"options": [
        {"name": "⭐"}, {"name": "⭐⭐"}, {"name": "⭐⭐⭐"}, 
        {"name": "⭐⭐⭐⭐"}, {"name": "⭐⭐⭐⭐⭐"}
    ]}},
    "Timezone": {"rich_text": {}},
    "Portfolio": {"url": {}},
    "Notes": {"rich_text": {}},
    "Last Contact": {"date": {}},
    "Availability": {"select": {"options": [
        {"name": "Full-time"}, {"name": "Part-time"}, {"name": "Project-based"}, {"name": "Unavailable"}
    ]}},
    # Relations добавляются динамически:
    # "Assigned Tasks": {"relation": {"database_id": tasks_db_id}}
} 