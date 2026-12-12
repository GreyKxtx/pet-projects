# CompanyOS Relations Map - Карта связей между базами данных

## 🔗 ЦЕНТРАЛЬНЫЕ ХАБЫ СВЯЗЕЙ

### 1. 🏢 PROJECTS (Главный хаб)
**Связи ОТ Projects:**
- → Tasks (One-to-Many)
- → Goals (One-to-Many) 
- → Meetings (One-to-Many)
- → Documents (One-to-Many)
- → Invoices (One-to-Many)
- → Income_Expenses (One-to-Many)
- → Subscriptions (One-to-Many)
- → Services (Many-to-Many)

**Связи К Projects:**
- ← Clients (One-to-Many)
- ← Employees (Project Manager - One)
- ← Employees (Team - Many)

### 2. 👥 EMPLOYEES (HR хаб)
**Связи ОТ Employees:**
- → Tasks (Assignee/Creator - One-to-Many)
- → Projects (Manager - One-to-Many)
- → Projects (Team Member - Many-to-Many)
- → Meetings (Participants - Many-to-Many)
- → Goals (Responsible - One-to-Many)
- → Services (Responsible - Many-to-Many)
- → Subscriptions (Assigned To - One-to-Many)
- → Bookmarks (Added By - One-to-Many)
- → Calculator (Created By - One-to-Many)

**Связи К Employees:**
- ← Employees (Manager - Self-reference)

### 3. 🤝 CLIENTS (Бизнес хаб)
**Связи ОТ Clients:**
- → Projects (One-to-Many)
- → Documents (One-to-Many)
- → Invoices (One-to-Many)
- → Income_Expenses (One-to-Many)

## 📊 ДЕТАЛЬНАЯ КАРТА СВЯЗЕЙ

### TASKS связи:
```
Tasks ←→ Projects (Many-to-One)
Tasks ←→ Employees (Assignee - Many-to-One)
Tasks ←→ Employees (Creator - Many-to-One)
Tasks ←→ Documents (One-to-Many)
Tasks ←→ Freelance (One-to-Many)
```

### PROJECTS связи:
```
Projects ←→ Clients (Many-to-One)
Projects ←→ Employees (Manager - Many-to-One)
Projects ←→ Employees (Team - Many-to-Many)
Projects ←→ Tasks (One-to-Many)
Projects ←→ Goals (One-to-Many)
Projects ←→ Meetings (One-to-Many)
Projects ←→ Documents (One-to-Many)
Projects ←→ Invoices (One-to-Many)
Projects ←→ Income_Expenses (One-to-Many)
Projects ←→ Subscriptions (One-to-Many)
Projects ←→ Services (Many-to-Many)
```

### EMPLOYEES связи:
```
Employees ←→ Employees (Manager - Self-reference)
Employees ←→ Tasks (Assignee - One-to-Many)
Employees ←→ Tasks (Creator - One-to-Many)
Employees ←→ Projects (Manager - One-to-Many)
Employees ←→ Projects (Team - Many-to-Many)
Employees ←→ Meetings (Participants - Many-to-Many)
Employees ←→ Goals (Responsible - One-to-Many)
Employees ←→ Services (Responsible - Many-to-Many)
Employees ←→ Subscriptions (Assigned To - One-to-Many)
Employees ←→ Bookmarks (Added By - One-to-Many)
Employees ←→ Calculator (Created By - One-to-Many)
```

### CLIENTS связи:
```
Clients ←→ Projects (One-to-Many)
Clients ←→ Documents (One-to-Many)
Clients ←→ Invoices (One-to-Many)
Clients ←→ Income_Expenses (One-to-Many)
```

### MEETINGS связи:
```
Meetings ←→ Employees (Participants - Many-to-Many)
Meetings ←→ Projects (Many-to-One)
Meetings ←→ Documents (Minutes - One-to-One)
```

### DOCUMENTS связи:
```
Documents ←→ Tasks (Many-to-One)
Documents ←→ Projects (Many-to-One)
Documents ←→ Clients (Many-to-One)
Documents ←→ Meetings (Minutes - One-to-One)
```

### CANDIDATES связи:
```
Candidates → Employees (При найме - One-to-One)
```

### SERVICES связи:
```
Services ←→ Projects (Case Studies - Many-to-Many)
Services ←→ Employees (Responsible - Many-to-Many)
```

### INVOICES связи:
```
Invoices ←→ Clients (Many-to-One)
Invoices ←→ Projects (Many-to-One)
Invoices ←→ Income_Expenses (One-to-One)
```

### INCOME_EXPENSES связи:
```
Income_Expenses ←→ Invoices (One-to-One)
Income_Expenses ←→ Projects (Many-to-One)
Income_Expenses ←→ Clients (Many-to-One)
```

### SUBSCRIPTIONS связи:
```
Subscriptions ←→ Employees (Assigned To - Many-to-One)
Subscriptions ←→ Projects (Many-to-One)
```

### GOALS связи:
```
Goals ←→ Projects (Many-to-One)
Goals ←→ Employees (Responsible - Many-to-One)
```

### BOOKMARKS связи:
```
Bookmarks ←→ Employees (Added By - Many-to-One)
```

### CALCULATOR связи:
```
Calculator ←→ Employees (Created By - Many-to-One)
```

### FREELANCE связи:
```
Freelance ←→ Tasks (One-to-Many)
```

### DASHBOARD связи:
```
Dashboard → Все базы (Read-only для виджетов)
```

## ⚠️ КРИТИЧЕСКИЕ ЗАВИСИМОСТИ

### Порядок создания (по зависимостям):
1. **Базовые** (без зависимостей): Employees, Clients, Services, Bookmarks, Calculator, Dashboard
2. **Второй уровень**: Projects, Candidates, Freelance
3. **Третий уровень**: Tasks, Goals, Meetings, Invoices, Subscriptions, Income_Expenses
4. **Финальный**: Documents (связан со всеми)

### Двусторонние связи (dual_property):
- Projects ↔ Tasks
- Projects ↔ Employees (Team)
- Employees ↔ Tasks (Assignee)
- Clients ↔ Projects
- Invoices ↔ Income_Expenses

---
*Карта связей готова для имплементации*
