import { styled, TextField } from "@mui/material";

export const Field = styled(TextField)(({ theme }) => ({
    width: '100%',
    
    '& fieldset': {
        border: 'none',
    },

    '& .MuiInputBase-root': {
        borderRadius: theme.borderRadius.primary,
        backgroundColor: theme.palette.background.light,
        boxShadow: theme.palette.shadows.secondary,
        ...theme.typography.body1,
        border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
        color: theme.palette.text.main,

        '& input': {
            padding: '12px 16px',
            borderRadius: theme.borderRadius.primary,

            "&::placeholder": {
                opacity: 1,
                color: theme.palette.text.description,
            },
        },
        
        '&:hover': {
            borderColor: theme.palette.success.main,
        }
    },

    '.Mui-focused': {
        borderColor: theme.palette.success.main,
    },

    '& .MuiFormHelperText-root': {
        position: 'absolute',
        bottom: '-18px',
        margin: '0 8px',
        color: theme.palette.error.main,
        ...theme.typography.caption,
    },

    '.Mui-error': {
        borderColor: theme.palette.error.main,
    },

    '.Mui-disabled': {
        color: theme.palette.text.description,
        backgroundColor: theme.palette.background.main,

        '&:hover': {
            borderColor: theme.palette.border.main,
        },
    }
}))