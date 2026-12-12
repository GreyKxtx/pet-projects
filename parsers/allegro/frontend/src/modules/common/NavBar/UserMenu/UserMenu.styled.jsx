import { styled, Typography } from "@mui/material";
import { theme } from "shared/styled/customTheme";

export const UserMenuWrapper = styled('div')(({ theme }) => ({
    padding: 4,
    '& .MuiDivider-root': {
        borderColor: theme.palette.text.secondary,
    }
}));

export const UserWrapper = styled('div')(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    padding: '16px 0',
}));

export const AvatarWrapper = styled('div')(() => ({
    width: 48,
    height: 48,

    '& img': {
        width: 48,
        height: 48,
        objectFit: 'cover',
        borderRadius: '50%',
    }
}))

export const UserInfo = styled('div')(() => ({
    width: 'calc(100% - 57px)',
}))

export const UserName = styled(Typography)(() => ({
    color: theme.palette.text.secondary,
    whiteSpace: 'nowrap',       
    overflow: 'hidden',          
    textOverflow: 'ellipsis',  
}));

export const UserEmail = styled(Typography)(() => ({
    color: theme.palette.text.description,
    whiteSpace: 'nowrap',       
    overflow: 'hidden',          
    textOverflow: 'ellipsis',  
}));