import { Button, IconButton, styled, Typography } from "@mui/material";

export const Background = styled('div')(({ theme }) => ({
    width: '100%',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.palette.background.main,
}));

export const Title = styled(Typography)(({ theme }) => ({
    color: theme.palette.success.main,
    marginBottom: 10,
}));

export const Wrapper = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',

    '& .logo': {
        width: 130,
        height: 130,
        fill: theme.palette.success.main,
    },
}));

export const LoginForm = styled('form')(() => ({
    display: 'flex',
    flexDirection: 'column',
    gap: 21,
    width: 295,
    marginLeft: 45,
}));

export const FormButton = styled(Button)(({ theme }) => ({
    width: '100%',
    padding: 14,
    borderRadius: theme.borderRadius.primary,
    color: theme.palette.text.secondary,
    backgroundColor: theme.palette.success.main,
    textTransform: 'none',
    ...theme.typography.body1,

    '&:hover': {
        backgroundColor: theme.palette.success.dark,
    },
}));

export const Copyright = styled(Typography)(({ theme }) => ({
    position: 'absolute',
    bottom: 10,
    color: theme.palette.text.description,
}));

export const PasswordWrapper = styled('div')(() => ({
    position: 'relative',
}));

export const PasswordButton = styled(IconButton)(({theme}) => ({
    position: 'absolute',
    width: 24,
    height: 24,
    padding: 0,
    right: 12,
    top: '50%',
    transform: 'translateY(-50%)',

    '& svg': {
        stroke: theme.palette.text.description,
        transition: 'stroke' + theme.transitions.main,
    },

    '&:hover': {
        backgroundColor: 'transparent',
        '& svg': {
            stroke: theme.palette.success.main,
        }
    }
}));