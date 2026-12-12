import {
  styled,
} from '@mui/material';


export const Confirmation = styled('div')(({ theme }) => ({
  marginBottom: 16,
  ...theme.typography.subtitle2,
  color: theme.palette.text.main,

  '& .name': {
    color: theme.palette.success.main,
  }
}));
