import { Button, styled } from "@mui/material";

export const CustomButton = styled(Button)(({ theme }) => ({
    width: 'fit-content',
    display: 'flex',
    alignItems: 'center',
    padding: '6px 14px',
    gap: 10,
    borderRadius: theme.borderRadius.primary,
    color: theme.palette.text.secondary,
    backgroundColor: theme.palette.success.main,
    border: theme.borderLine.primary + theme.palette.success.main,
    ...theme.typography.body1,
    textTransform: 'none',
    transition: `background-color ${theme.transitions.main}, color ${theme.transitions.main}, border-color ${theme.transitions.main}`,

    '& svg': {
        width: 24,
        height: 24,
        stroke: theme.palette.text.secondary,
    },

    '&:hover': {
        backgroundColor: theme.palette.success.dark,
        borderColor: theme.palette.success.dark
    },

    '&.Mui-disabled': {
        borderColor: theme.palette.text.description,
        backgroundColor: theme.palette.background.light,
        color: theme.palette.text.description,

        '& svg': {
            stroke: theme.palette.text.description,
        },
    },
}))