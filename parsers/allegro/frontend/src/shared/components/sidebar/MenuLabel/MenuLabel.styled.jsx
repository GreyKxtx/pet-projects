import { styled, Typography } from '@mui/material';

export const Text = styled(Typography)(({ theme, open }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    height: 40,
    margin: 'auto',
    padding: open ? '0px 16px' : '0 4px',
    color: theme.palette.text.secondary,
    ...theme.typography.h4,
    fontSize: !open && 12,
    lineHeight: !open && 18 / 12,
    whiteSpace: open ? 'nowrap' : 'wrap',
}));
