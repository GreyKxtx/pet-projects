import { IconButton, styled } from "@mui/material";

export const LogoContainer = styled('div')(({ theme, open }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '20px 0 20px 9px',
    gap: 3,
    ...theme.typography.h3,
    whiteSpace: 'nowrap',
    color: theme.palette.text.secondary,
    transition: 'fill' + theme.transitions.main,

    '& .logo': {
        width: 38,
        height: 38,
        fill: theme.palette.text.secondary,
        cursor: !open && 'pointer',

        '&:hover': {
            fill: !open && theme.palette.success.main,
        }
    },
}));

export const LogoToggleWrapper = styled('div')(({theme}) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 78,
}));

export const CollapseButton = styled(IconButton)(({theme}) => ({
    width: 24,
    height: 24,
    padding: 0,

    '& svg': {
        width: 24,
        height: 24,
        stroke: theme.palette.text.secondary,
        transition: 'stroke' + theme.transitions.main,

        '&:hover': {
            stroke: theme.palette.success.main,
        }
    },

    '&:hover': {
        backgroundColor: 'transparent',
    }
}));