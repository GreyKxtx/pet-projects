import { styled, Switch } from "@mui/material";

export const SwitcherBox = styled('div')(({ theme }) => ({
    height: 24,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 21,

    '& .icon': {
        width: 24,
        height: 24,
        stroke: theme.palette.text.secondary,
    },
    
}));

export const Switcher = styled(Switch)(({ theme }) => ({
    width: 48,
    height: 24,
    padding: 0,

    '& .MuiButtonBase-root': {
        color: theme.palette.success.main,
        padding: 1,
    },

    '& .MuiSwitch-switchBase': {
        '& + .MuiSwitch-track': {
            backgroundColor: theme.palette.background.light,
            opacity: 1,
            border: 0,
            borderRadius: 15,
        },

        '&.Mui-checked': {
            transform: 'translateX(24px)',

            '& + .MuiSwitch-track': {
                backgroundColor: theme.palette.background.light,
                opacity: 1,
                border: 0,
            },
        },
    },
    
    '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 22,
        height: 22,
    },
    
}))