# CompanyOS Database Schemas Package
# Модульная организация схем баз данных для CompanyOS

from .core_schemas import *
from .business_schemas import *
from .financial_schemas import *
from .hr_schemas import *
from .tools_schemas import *

__all__ = [
    # Core schemas
    'tasks_props_enhanced', 'projects_props_enhanced', 'employees_props_enhanced',
    'documents_props_enhanced', 'meetings_props_enhanced',
    
    # Business schemas  
    'clients_props', 'services_props', 'goals_props',
    
    # Financial schemas
    'invoices_props', 'income_expenses_props', 'subscriptions_props',
    
    # HR schemas
    'candidates_props', 'freelance_props',
    
    # Tools schemas
    'dashboard_props', 'bookmarks_props', 'calculator_props'
] 