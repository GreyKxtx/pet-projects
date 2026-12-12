import { styled, IconButton } from '@mui/material';
import { LuMoreVertical } from 'react-icons/lu';

export const CustomIconButton = styled(IconButton)(({ theme }) => ({
  padding: 0,
  '&:hover': {
    backgroundColor: 'transparent',
    '& svg': {
      stroke: theme.palette.success.main,
    },
  },
}));

export const MoreIcon = styled(LuMoreVertical)(({ theme }) => ({
  width: '24px',
  height: '24px',
  stroke: theme.palette.text.main,

  '&:hover': {
    stroke: theme.palette.success.dark,
  },
}));
