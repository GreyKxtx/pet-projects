import { Button, Menu, styled } from "@mui/material";

export const StyledList = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    width: 647,
    marginTop: 7,
    borderRadius: theme.borderRadius.primary,
    backgroundColor: theme.palette.background.light,
    border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
  },

  '& .MuiList-root': {
    padding: 24,
  },
}));

export const InputsGroupsWrapper = styled('div')(() => ({
  display: 'flex',
  gap: 21,
  marginBottom: 21,
}));

export const InputsGroup = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 21,
  width: 'calc((100% - 21px) / 2)',
}));

export const ButtonWrapper = styled('div')(() => ({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: 18,
  marginTop: 21,
}));

export const FilterButton = styled(Button)(({ theme, color }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 10px',
  borderRadius: theme.borderRadius.primary,
  textTransform: 'none',
  ...theme.typography.body2,
  color: color === 'secondary' ? theme.palette.text.main : theme.palette.text.secondary,
  backgroundColor: color === 'secondary' ? theme.palette.background.light : theme.palette.success.main,
  border: `${theme.borderLine.primary} ${color === 'secondary' ? theme.palette.text.main : theme.palette.success.main}`,
  stroke: color === 'secondary' ? theme.palette.background.light : theme.palette.success.main,

  '& svg': {
    width: 24,
    height: 24,
  },

  '&:hover': {
    backgroundColor: color === 'secondary' ? theme.palette.background.light : theme.palette.success.dark,
    border: `${theme.borderLine.primary} ${color === 'secondary' ? theme.palette.success.main : theme.palette.success.dark}`,
  }
}))