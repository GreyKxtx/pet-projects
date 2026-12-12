import { createLazyFileRoute, redirect } from '@tanstack/react-router'
import NavBar from 'modules/common/NavBar';

export const Route = createLazyFileRoute('/')({
  beforeLoad: async ({ context, location }) => {
    const { isLoggedIn } = context;

    if (!isLoggedIn) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: () => <NavBar />
})