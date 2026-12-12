import { styled, FormControl, Select } from '@mui/material';
import { LuChevronDown } from 'react-icons/lu';

export const SelectIcon = styled(LuChevronDown)(({ theme }) => ({
  '&.MuiSelect-icon': {
    width: '24px',
    height: '24px',
    stroke: theme.palette.text.main,
    top: '50%',
    transform: 'translateY(-50%)',

  '&:hover': {
      borderColor: theme.palette.success.main,
    },
  }
}));

export const InputSelect = styled(Select)(({ theme, maxwidth }) => ({
  ...theme.typography.caption,
  maxWidth: maxwidth ?? '540px',

  [theme.breakpoints.down('tablet')]: {
    width: '100%',
  },

  [theme.breakpoints.up('laptop')]: {
    ...theme.typography.body1,
  },

  '& em': {
    fontStyle: 'normal',
    color: 'gray',
  },
}));

export const Control = styled(FormControl)(({ theme, disabled }) => ({
  borderRadius: theme.borderRadius.primary,
  boxShadow: theme.palette.shadows.secondary,

  [theme.breakpoints.down('tablet')]: {
    width: '100%',
  },

  fieldset: {
    border: 'none',
    borderWidth: '0px',
  },

  '& .MuiFormHelperText-root': {
    position: 'absolute',
    bottom: '-18px',
    margin: '0 8px',
    color: theme.palette.error.main,
    ...theme.typography.caption,
  },

  '& .MuiInputBase-root': {
    padding: '12px 16px',
    borderRadius: theme.borderRadius.primary,
    border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
    background: theme.palette.background.light,

    '& input': {
      borderRadius: theme.borderRadius.primary,
    },

    '&:hover': {
      borderColor: !disabled && theme.palette.success.main,
    },
  },

  '.Mui-focused': {
    borderColor: theme.palette.success.main,
  },
  
  '& .MuiInputBase-input': {
    padding: 0,
    ...theme.typography.body1,
  },

  '.Mui-error': {
    borderColor: theme.palette.error.main,
  },

  '.Mui-disabled': {
    color: theme.palette.text.description,
    backgroundColor: theme.palette.background.main,

  '&:hover': {
      borderColor: theme.palette.border.main,
    },
  },

  '& .MuiFormLabel-root': {
    opacity: 1,
    color: theme.palette.text.description,
    top: -2,
    left: 3,

    '&.MuiInputLabel-shrink': {
      display: 'none',
    }
  }
}));

export const Wrapper = styled('div')(({theme, label}) => ({
  display: label && 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
}));
