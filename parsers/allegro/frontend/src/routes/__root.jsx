import { Container } from "@mui/material";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import ToastContainer from "modules/common/ToastContainer";
import { theme } from "shared/styled/customTheme";
export const Route = createRootRoute({
  component: () => {
    return (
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
        <TanStackRouterDevtools />
        <ToastContainer theme={theme} />
      </Container>
    );
  },
  onError: (err) => console.error(err),
});
