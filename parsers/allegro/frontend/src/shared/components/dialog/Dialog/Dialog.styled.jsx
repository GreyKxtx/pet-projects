import { styled, Dialog } from '@mui/material';

export const DialogWrapper = styled(Dialog)(({ theme, size }) => ({
    '.MuiPaper-root': {
        width: size === 'wide' ? 977 : 653,
        maxHeight: 600,
        padding: 36,
        backgroundColor: theme.palette.background.light,
        borderRadius: theme.borderRadius.primary,
        border: `${theme.borderRadius.primary} ${theme.palette.border.main}`,
        boxShadow: theme.palette.shadows.main,
    },
}));
