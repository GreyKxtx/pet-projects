import { createLazyFileRoute } from '@tanstack/react-router'
import ProductsPage from 'pages/ProductsPage'

export const Route = createLazyFileRoute('/_private/products')({
  component: () => <ProductsPage />
})