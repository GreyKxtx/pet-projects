import { Divider, styled } from "@mui/material";

export const CustomDivider = styled(Divider)(({ theme, color }) => ({
    borderColor: theme.palette.border[color ?? 'dark'],
}))