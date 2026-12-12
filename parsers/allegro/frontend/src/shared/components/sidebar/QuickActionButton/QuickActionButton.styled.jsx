import { styled, ListItemButton } from "@mui/material";

export const CustomButton = styled(ListItemButton)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: '8px 16px',
    color: theme.palette.text.secondary,
    backgroundColor: theme.palette.background.dark,
    borderRadius: theme.borderRadius.primary,
    ...theme.typography.body1,
    whiteSpace: 'nowrap',
    transition: 'none',
    marginBottom: 1,

    '&:hover': {
        backgroundColor: 'rgba(190, 216, 251, 0.5)',
        outline: theme.borderLine.primary + theme.palette.success.main,
    },

    '& svg': {
        width: 24,
        height: 24,
        stroke: theme.palette.text.secondary,
    },
}))

export const FlexWrapper = styled('div')(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: 16,
}))