import { createFileRoute, redirect } from '@tanstack/react-router';
import NavBar from 'modules/common/NavBar';

export const Route = createFileRoute('/_private')({
  beforeLoad: async ({ context, location }) => {
    const { isLoggedIn, isRefreshing } = context;

    const shouldRedirect = !isRefreshing && !isLoggedIn;
    if (shouldRedirect) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: () => <NavBar/>,
});
