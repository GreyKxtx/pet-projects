import { Button, styled, Typography } from "@mui/material";

export const MainGrid = styled('div')(({ theme }) => ({
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 32,

    '& .total-card': {
        position: 'relative',
        width: 'calc((100% - 32px) / 2)',
    },

    '& .total-card__image': {
        position: 'absolute',
        zIndex: 1,
        right: 0,
        bottom: 0,
    },

    '& .employees': {
        width: 'calc(100% / 3)',
    },

    '& .chart': {
        padding: '24px 0 0 24px',
    },

    '& .category': {
        width: 'calc((100% - 2*32px)/3)',
        height: 282,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',  // Это поможет заголовкам остаться наверху
    },

    '& .actions': {
        width: 'calc((100% - 2*32px)/3)',
    },
}));

export const ActionButton = styled(Button)(({ theme }) => ({
    width: '100%',
    padding: 8,
    textTransform: 'none',
    borderRadius: theme.borderRadius.primary,
    backgroundColor: theme.palette.background.dark,
    color: theme.palette.text.secondary,
    ...theme.typography.body1,

    '&:hover': {
        backgroundColor: theme.palette.success.main,
    }
}));

export const TotalCardQuantity = styled(Typography)(() => ({
    zIndex: 2,
}));

export const TotalCardDifference = styled('div')(({ theme, color }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    color: color === 'error' ? theme.palette.error.main : theme.palette.success.secondary,
    ...theme.palette.body1,

    '& svg': {
        width: 24,
        height: 24,
        stroke: color === 'error' ? theme.palette.error.main : theme.palette.success.secondary,
    }
}))