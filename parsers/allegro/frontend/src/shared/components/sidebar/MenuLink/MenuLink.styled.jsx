import { Link } from '@tanstack/react-router';
import { styled } from '@mui/material';

export const CustomLink = styled(Link)(({ theme }) => ({
  display: 'flex',
  gap: 16,
  alignItems: 'center',
  padding: '8px 16px',
  borderRadius: theme.borderRadius.primary,
  color: theme.palette.text.secondary,
  ...theme.typography.body1,
  width: '240px',
  textDecoration: 'none',
  cursor: 'pointer',
  whiteSpace: 'nowrap',

  ':hover': {
    outline: `${theme.borderLine.primary} ${theme.palette.success.main}`,
    backgroundColor: 'rgba(190, 216, 251, 0.5)',
  },
  ':focus': {
    outline: `${theme.borderLine.primary} ${theme.palette.success.main}`,
  },
  '&.active': {
    backgroundColor: theme.palette.success.main,
    outline: 'none',
    },
  
  '& svg': {
    width: 24,
    height: 24,
    stroke: theme.palette.text.secondary,
  },
}));
