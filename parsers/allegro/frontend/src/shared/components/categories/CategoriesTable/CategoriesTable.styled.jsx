import { styled } from "@mui/material";

export const Table = styled('div')(() => ({
    overflow: 'hidden',
}));

export const TableData = styled('div')(() => ({
    height: 'calc(100% - 24px)',
    overflowY: 'auto',
}));

export const TableTitle = styled('div')(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    color: theme.palette.text.description,
    ...theme.typography.h4,
    borderBottom: `${theme.borderLine.primary} ${theme.palette.border.main}`,
    paddingBottom: 4,
}));

export const TableInfo = styled('div')(({theme}) => ({
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',

    '&:not(:last-of-type)': {
        borderBottom: `${theme.borderLine.primary} ${theme.palette.border.main}`,
    },

    '&:hover': {
        backgroundColor: theme.palette.background.secondary,
    }
}));

export const TableText = styled('span')(({ theme, addedLast24Hours }) => ({
    ...theme.typography.body1,
    color: addedLast24Hours ? theme.palette.success.secondary : theme.palette.text.main,
}))
