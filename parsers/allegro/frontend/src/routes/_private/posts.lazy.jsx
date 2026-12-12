import { createLazyFileRoute } from '@tanstack/react-router'
import EbayPostsPage from 'pages/EbayPostsPage'

export const Route = createLazyFileRoute('/_private/posts')({
  component: () => <EbayPostsPage />
})