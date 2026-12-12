import { Box, Drawer, styled } from "@mui/material";
import { closedMixin, openedMixin } from "shared/utils/sidebarMixins";

const drawerWidth = 256;
const collapsedDrawerWidth = 72;

export const Container = styled(Box)(() => ({
  display: 'flex',
  height: '100vh',
}));

export const NavBox = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.main,
    boxShadow: theme.palette.shadows.nav,
    zIndex: 2,
}));

export const NavDrawer = styled(Drawer)(({ theme, open }) => ({   
    height: '100vh', 
    overflowX: 'hidden',

    ...(open && {
        ...openedMixin(theme),
        width: drawerWidth,
        '& .MuiDrawer-paper': openedMixin(theme),
    }),
    ...(!open && {
        ...closedMixin(theme),
        width: collapsedDrawerWidth,
        '& .MuiDrawer-paper': closedMixin(theme),
    }),
    
    '& .MuiDrawer-paper': {
        position: 'static',
        boxSizing: 'border-box',
        overflowX: 'hidden',
        border: 'none',
        backgroundColor: theme.palette.background.dark,
    },

    '& .MuiPaper-root': {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 21,
        padding: '0 8px',
    },

    '& .MuiList-root': {
        padding: 0,
    },

    '& .MuiListItem-root': {
        padding: 0,
    }
}));

export const MainBox = styled(Box)(({ theme }) => ({
    width: '100%',
    padding: '54px 68px 54px 45px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    flexGrow: 1,
    transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
}));