import { styled } from "@mui/material";

export const StatusWrapper = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 8,

    '& .MuiChip-root': {
        width: 110,
    }
}));