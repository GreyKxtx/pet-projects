import { createLazyFileRoute } from '@tanstack/react-router'
import ParserPage from 'pages/ParserPage'

export const Route = createLazyFileRoute('/_private/parser')({
  component: () => <ParserPage />
})