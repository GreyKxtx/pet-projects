import { styled } from "@mui/material";

export const Card = styled('div')(({ theme }) => ({
    width: 'calc((100% - 12px*4)/5)',
    minWidth: 232,
    height: 300,
    padding: '27px 16px',
    border: theme.borderLine.primary + theme.palette.text.main,
    borderRadius: theme.borderRadius.primary,
    backgroundColor: theme.palette.background.light,
    textAlign: 'center',
    transition: 'borderColor' + theme.transitions.main,

    '&:hover': {
        cursor: 'pointer',
        borderColor: theme.palette.success.main,

        '& p': {
            color: theme.palette.success.main,
        },
    },

    '& img': {
        maxWidth: 200,
        height: 200,
        objectFit: 'cover',
        marginBottom: 16,
    },
}));

export const PostTitle = styled('p')(({ theme }) => ({
    ...theme.typography.title2,
    color: theme.palette.text.main,
    whiteSpace: 'nowrap',       
    overflow: 'hidden',          
    textOverflow: 'ellipsis', 
    transition: 'color' + theme.transitions.main,
}));