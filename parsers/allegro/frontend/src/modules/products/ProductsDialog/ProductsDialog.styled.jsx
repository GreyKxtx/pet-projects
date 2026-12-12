import { styled, Typography } from "@mui/material";
import zIndex from "@mui/material/styles/zIndex";

export const InputsGroupsWrapper = styled('div')(() => ({
    display: 'flex',
    gap: 21,
    marginBottom: 21,
}));

export const InputsGroup = styled('div')(() => ({
    display: 'flex',
    flexDirection: 'column',
    gap: 21,
    width: 'calc((100% - 21px) / 2)',
}));

export const FileField = styled('div')(({ theme }) => ({
    position: 'relative',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '12px 16px',
    backgroundColor: theme.palette.background.light,
    color: theme.palette.text.description,
    border: theme.borderLine.primary,
    borderColor: theme.palette.border.main,
    borderRadius: theme.borderRadius.primary,
    boxShadow: theme.palette.shadows.secondary,

    '& svg': {
        width: 24,
        height: 24,
        stroke: theme.palette.text.description,
        transition: 'stroke' + theme.transitions.main,

        '&:hover': {
            stroke: theme.palette.success.main,
        },
    },

    '& .MuiButtonBase-root': {
        padding: 0,

        '&:hover': {
            backgroundColor:'transparent',
        },
    },

    '& .clear': {
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        right: 16,
        zIndex: 2,
    }
}));

export const FileName = styled('p')(({ theme }) => ({
    height: 24,
    color: theme.palette.success.main,
    textDecoration: 'underline',
    maxWidth: 'calc(100% - 72px)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
}));