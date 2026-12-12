import { createLazyFileRoute } from '@tanstack/react-router'
import EmployeesPage from 'pages/EmployeesPage'

export const Route = createLazyFileRoute('/_private/employees')({
  component: () => <EmployeesPage />
})