import { styled, Typography } from '@mui/material';

const color = (theme, type) => {
  switch (type) {
  case 'success':
      return theme.palette.success.secondary;
  case 'error':
      return theme.palette.error.main;
  case 'warning':
      return theme.palette.warning.main;
  case 'info':
      return theme.palette.success.main;
    default:
      return theme.palette.text.main;
  }
};

export const TextContainer = styled('div')(({theme, type}) => ({
  display: 'flex',
  gap: 10, 

  '& svg': {
    width: 20,
    height: 20,
    stroke: color(theme, type),
  },
}));

export const Title = styled(Typography)(({ theme, type }) => ({
  marginBottom: 15,
  color: color(theme, type),
  fontWeight: 600,
}));

export const Description = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.description,
  whiteSpace: 'wrap',
  overflow: 'hidden',
}));