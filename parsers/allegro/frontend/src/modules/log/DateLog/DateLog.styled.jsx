import { Dialog, styled } from "@mui/material";

export const DateLogBackdrop = styled(Dialog)(({ theme }) => ({
    '.MuiPaper-root': {
        maxHeight: 730,
        maxWidth: 1550,
        width: '80vw',
        height: '75vh',
        backgroundColor: theme.palette.background.light,
        borderRadius: theme.borderRadius.primary,
        border: `${theme.borderRadius.primary} ${theme.palette.border.main}`,
        boxShadow: theme.palette.shadows.main,
        overflowY: 'auto',
    },
}))