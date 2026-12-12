import { Chip, styled } from "@mui/material";

export const Status = styled(Chip)(({ theme, status }) => ({
    width: 'fit-content',
    height: 'auto',
    padding: '3px 12px',
    borderRadius: theme.borderRadius.primary,
    backgroundColor: theme.palette.status[status ?? 'ready'],
    color: theme.palette.text.secondary,

    '& .MuiChip-label': {
        padding: 0,
    }
}));