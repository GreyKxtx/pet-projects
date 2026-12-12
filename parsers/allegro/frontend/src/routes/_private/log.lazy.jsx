import { createLazyFileRoute } from '@tanstack/react-router'
import LogPage from 'pages/LogPage'

export const Route = createLazyFileRoute('/_private/log')({
  component: () => <LogPage
  />
})