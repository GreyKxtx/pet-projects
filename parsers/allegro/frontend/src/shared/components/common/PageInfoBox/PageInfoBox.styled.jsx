import { styled } from "@mui/material";

export const PageBox = styled('div')(({ theme, gap, marginTop }) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: gap,
    marginTop: marginTop,
    backgroundColor: theme.palette.background.light,
    padding: 24,
    borderRadius: theme.borderRadius.primary,
    border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
    boxShadow: theme.palette.shadows.main,
}));

export const HeaderBox = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
}))