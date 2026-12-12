import { styled, Typography } from "@mui/material";

export const EmployeeWrapper = styled('div')(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '12px 0',
}));

export const AvatarWrapper = styled('div')(() => ({
    width: 48,
    height: 48,

    '& img': {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '50%',
    }
}));

export const EmployeeData = styled('div')(() => ({
    width: 'calc(100% - 64px)',
}));

export const EmployeeName = styled(Typography)(({theme}) => ({
    color: theme.palette.text.main,
    textOverflow: 'ellipsis',
    textWrap: 'nowrap',
    overflow: 'hidden',
}));

export const EmployeeEmail = styled(Typography)(({theme}) => ({
    color: theme.palette.text.description,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
}));