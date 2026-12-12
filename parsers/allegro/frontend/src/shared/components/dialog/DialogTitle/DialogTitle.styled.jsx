import { styled, Typography } from '@mui/material';
export const Wrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'start',
  justifyContent: 'space-between',
  marginBottom: 16,
}));

export const TextWrapper = styled('div')(() => ({
  
}));

export const Title = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.main,
}));

export const Description = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.description,
  ...theme.palette.body1,
}));
