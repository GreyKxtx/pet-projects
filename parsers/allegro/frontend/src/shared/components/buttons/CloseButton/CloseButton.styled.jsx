import { styled, IconButton } from '@mui/material';
import { LuMoreVertical, LuX } from 'react-icons/lu';

export const CustomIconButton = styled(IconButton)(({ theme }) => ({
  padding: 0,
  '&:hover': {
    backgroundColor: 'transparent',
    '& svg': {
      stroke: theme.palette.success.main,
    },
  },
}));

export const CloseIcon = styled(LuX)(({ theme }) => ({
  width: '24px',
  height: '24px',
  stroke: theme.palette.text.main,

  '&:hover': {
    stroke: theme.palette.success.dark,
  },
}));
