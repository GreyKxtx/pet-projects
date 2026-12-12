import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { Container } from '@mui/material';
export const Route = createFileRoute('/_auth')({
  beforeLoad: async ({ context, location }) => {
    if (context.isLoggedIn) {
      throw redirect({
        to: location.search.redirect ?? '/',
      });
    }
  },
  component: () => (
    <Container
      sx={{
        position: 'relative',
        maxWidth: '2560px',
        backgroundColor: 'background.main',
        margin: 0,
        padding: 0,
      }}
    >
      <Outlet />
    </Container>
  ),
});
