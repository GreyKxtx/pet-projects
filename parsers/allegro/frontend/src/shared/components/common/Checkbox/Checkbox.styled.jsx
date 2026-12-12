import { styled, Checkbox } from '@mui/material';

const buttonSize = size => {
  switch (size) {
    case 's':
      return {
        width: '16px',
        height: '16px',
      };
    case 'm':
      return {
        width: '24px',
        height: '24px',
      };
    case 'l': return {
      width: '30px',
      height: '30px',
    };
  }
};

export const StyledCheckbox = styled(Checkbox)(({ theme, size }) => ({
  padding: 0,
  '& svg': {
    ...buttonSize(size),
    borderRadius: theme.borderRadius.secondary,
    stroke: theme.palette.text.main,
  },

  '&.MuiCheckbox-root.MuiCheckbox-indeterminate': {
    '& svg': {
      stroke: theme.palette.text.main,
    },

    '&.Mui-disabled svg': {
      stroke: theme.palette.text.disabled,
    },
  },

  '&.Mui-disabled svg': {
    stroke: theme.palette.text.disabled,
  },
}));
