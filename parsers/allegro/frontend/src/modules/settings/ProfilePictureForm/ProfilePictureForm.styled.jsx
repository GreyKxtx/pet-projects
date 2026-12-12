import { styled } from "@mui/material";

export const PictureFormWrapper = styled('div')(({ theme }) => ({
    display: 'flex',
    gap: 45,
    marginBottom: 35,
}))

export const PictureWrapper = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 33,

    '& img': {
        width: 128,
        height: 128,
        borderRadius: '50%',

    }
}))