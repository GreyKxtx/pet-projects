import { Button, styled } from "@mui/material";

const buttonsColor = (theme, color) => {
    switch (color) {
        case 'secondary':
            return theme.palette.background.light;
        case 'error':
            return theme.palette.error.main;
        default:
            return theme.palette.success.main;
    }
};

const buttonsBorder = (theme, color) => {
    switch (color) {
        case 'secondary':
            return theme.palette.text.main;
        case 'error':
            return theme.palette.error.main;
        default:
            return theme.palette.success.main;
    }
};

const hoverColor = (theme, color) => {
    switch (color) {
        case 'secondary':
            return theme.palette.background.light;
        case 'error':
            return theme.palette.error.main;
        default:
            return theme.palette.success.dark;
    }
};

const hoverBorder = (theme, color) => {
    switch (color) {
        case 'secondary':
            return theme.palette.success.main;
        case 'error':
            return theme.palette.error.main;
        default:
            return theme.palette.success.dark;
    }
};

const disabledColor = (theme, color) => {
    switch (color) {
        case 'secondary':
            return theme.palette.background.secondary;
        case 'error':
            return theme.palette.error.main;
        default:
            return theme.palette.background.light;
    }
};

export const CustomButton = styled(Button)(({ theme, color }) => ({
   width: 'calc((100% - 21px) / 2)',
    padding: 14,
    border: `${theme.borderLine.primary} ${buttonsBorder(theme, color)}`,
    borderRadius: theme.borderRadius.primary,
    color: color === 'secondary' ? theme.palette.text.main : theme.palette.text.secondary,
    backgroundColor: buttonsColor(theme, color),
    ...theme.typography.body1,
    textTransform: 'none',
    transition: `background-color ${theme.transitions.main}, color ${theme.transitions.main}, border-color ${theme.transitions.main}`,

    '&:hover': {
        backgroundColor: hoverColor(theme, color),
        borderColor: hoverBorder(theme, color),
    },

    '&.Mui-disabled': {
        borderColor: theme.palette.text.description,
        backgroundColor: disabledColor(theme, color),
        color: theme.palette.text.description,
    },
}))