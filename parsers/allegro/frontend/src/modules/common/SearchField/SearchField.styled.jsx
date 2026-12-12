import { styled } from "@mui/material";

export const SearchForm = styled('form')(({ theme }) => ({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: 18,
    marginBottom: 21,

    '& button': {
        width: '200px',
        padding: 11,
    }
}))