import { createLazyFileRoute } from '@tanstack/react-router'
import SellersPage from 'pages/SellersPage'

export const Route = createLazyFileRoute('/_private/sellers')({
  component: () => <SellersPage />
})