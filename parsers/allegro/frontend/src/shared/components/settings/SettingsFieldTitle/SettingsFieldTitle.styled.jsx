import { styled } from "@mui/material";

export const Title = styled('p')(({ theme }) => ({
    width: 184,
    color: theme.palette.text.main,
    ...theme.typography.h5,
    fontWeight: 500,
}))