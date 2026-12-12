employees_props = {
    "Name":   {"title": {}},
    "Email":  {"email": {}},
    "Role":   {"select": {"options":[{"name":"Developer"},{"name":"Manager"}]}},
    "Status": {"select": {"options":[{"name":"Active"},{"name":"Inactive"}]}}
}

projects_props = {
    "Name":        {"title": {}},
    "Description": {"rich_text": {}},
    "Deadline":    {"date": {}},
    "Budget":      {"number": {}}
}

tasks_props = {
    "Name":     {"title": {}},
    # Project и Assignee будут дополняться в main, т.к. требуют id других баз
    "Status":   {"select": {"options":[{"name":"To Do"},{"name":"In Progress"},{"name":"Done"}]}},
    "Due Date": {"date": {}},
    "Progress": {"number": {}}
}

documents_props = {
    "Name":             {"title": {}},
    "Type":             {"select": {"options":[{"name":"Contract"},{"name":"Report"},{"name":"Specification"}]}},
    # Связи будут дополняться в main
    "Version":          {"number": {}},
    "Upload Date":      {"date": {}},
    "File":             {"files": {}}
}

meetings_props = {
    "Name": {"title": {}},
    "Date & Time":       {"date": {}},
    "Format":            {"select": {"options":[{"name":"Online"},{"name":"Offline"}]}},
    # Связи будут дополняться в main
}
