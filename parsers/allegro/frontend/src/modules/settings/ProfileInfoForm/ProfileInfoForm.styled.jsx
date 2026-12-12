import { styled } from "@mui/material";

export const FieldWrapper = styled('div')(({ theme }) => ({
    display: 'flex',
    gap: 8,
    alignItems: 'center',
    
    '& button': {
        width: 194,
        height: 47,
    },

    '& .MuiFormControl-root': {
        maxWidth: 448,

        '& .MuiInputBase-root': {
            color: theme.palette.text.description,

            '&.Mui-focused': {
                color: theme.palette.text.main,
            },
        },
    },
}))