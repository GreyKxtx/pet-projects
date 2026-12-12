import { styled } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";

export const Date = styled(DatePicker)(({ theme, disabled }) => ({
    maxWidth: '182px',
    backgroundColor: theme.palette.background.light,
    borderRadius: theme.borderRadius.primary,
    border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
    ...theme.typography.h4,
    color: theme.palette.text.main,

    fieldset: {
        border: 'none',
    },

    '& .MuiButtonBase-root': {
        '&:hover': {
            backgroundColor: 'transparent',
        },
    },

    '& .MuiInputBase-input': {
        padding: '8px 16px',
    },

    '& svg': {
        stroke: disabled ? theme.palette.text.disabled : theme.palette.text.main,
        width: '24px',
        height: '24px',

        '&:hover': {
            stroke: theme.palette.success.main,
        }
    },
}));