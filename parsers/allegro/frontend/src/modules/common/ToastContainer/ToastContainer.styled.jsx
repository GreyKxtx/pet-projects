import { ToastContainer } from 'react-toastify';
import { styled } from '@mui/material';

export const StyledToastContainer = styled(ToastContainer)(({ theme }) => ({
  '&.Toastify__toast-container': {
    top: '24px',
  },

  '& .Toastify__toast': {
    padding: '16px 14px',
    width: 300,
    height: 100,
  },

  '& .Toastify__toast-body': {
    padding: 0,
    margin: 0,
    alignItems: 'flex-start',
  },

  '.Toastify__close-button--light': {
    color: theme.palette.text.description,
    width: 11,
    height: 11,
    opacity: 1,

    '&:hover': {
      color: theme.palette.success.main,
    },
  }
}));