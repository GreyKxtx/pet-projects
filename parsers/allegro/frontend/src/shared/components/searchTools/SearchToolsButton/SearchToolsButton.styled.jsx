import { Button, styled } from "@mui/material";

export const ActionButton = styled(Button)(({ theme, active }) => ({
    padding: '6px 16px',
    gap: 6,
    borderRadius: theme.borderRadius.secondary,
    border: theme.borderLine.primary,
    backgroundColor: active === 'active' ? theme.palette.success.main : theme.palette.background.light,
    borderColor: active === 'active' ? theme.palette.success.main : theme.palette.text.main,
    color: active === 'active' ? theme.palette.text.secondary : theme.palette.text.main,
    ...theme.typography.body2,
    textTransform: 'none',

    '& svg': {
        width: 19.5,
        height: 19.5,
        stroke: active === 'active' ? theme.palette.text.secondary : theme.palette.text.main,
    },

    '&:hover': {
        backgroundColor: active === 'active' ? theme.palette.success.main : theme.palette.background.light,
        borderColor: active !== 'active' && theme.palette.success.main,
        color: active !== 'active' && theme.palette.text.main,
    },
}))