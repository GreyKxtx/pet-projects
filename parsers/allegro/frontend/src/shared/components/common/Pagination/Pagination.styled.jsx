import { styled } from '@mui/material';
import TablePagination from '@mui/material/TablePagination';
import { Button } from '@mui/material';

export const CustomTablePagination = styled(TablePagination)(({ theme }) => ({
  overflow: 'visible',
  '& .MuiTablePagination-toolbar': {
    minHeight: 0,

    '& .MuiTablePagination-actions': {
      [theme.breakpoints.down('tablet')]: {
        marginLeft: 0,
      },
    },
  },

  '& .MuiToolbar-root': {
    padding: 0,
  },

  '& .MuiTablePagination-selectLabel': {
    ...theme.typography.body1,
  },

  '& .MuiTablePagination-displayedRows': {
    ...theme.typography.body1,
  },

  '& .MuiInputBase-root': {
    margin: 0,
    marginLeft: 4,
    ...theme.typography.body1,

    '& svg': {
      display: 'none',
    },
  },

  '& .MuiSelect-select.MuiTablePagination-select.MuiInputBase-input': {
    padding: 0,
    color: theme.palette.success.main,
  },

  '& .MuiTablePagination-actions': {
    display: 'none',
  }
}));

export const Wrapper = styled('div')(({ theme, margin }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  ...theme.typography.body1,
  padding: '24px 0',
  marginTop: margin && theme.spacing(4),

  [theme.breakpoints.up('laptop')]: {
    marginTop: margin && theme.spacing(6),
  },
}));

export const PageButton = styled(Button)(({ theme }) => ({
  '&.MuiButtonBase-root': {
    ...theme.typography.body1,
    color: theme.palette.text.main,
    textTransform: 'none',
    padding: 0,
    minWidth: 30,
    borderRadius: 0,
    textDecoration: 'underline',

    '&.Mui-disabled': {
      color: theme.palette.text.disabled,
    },

    '&:hover': {
      cursor: 'pointer',
      color: theme.palette.success.main,
    },
  },
}));

export const FlexWrapper = styled('div')(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: 24,
}))