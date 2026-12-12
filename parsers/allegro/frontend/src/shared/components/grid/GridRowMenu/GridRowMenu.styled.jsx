import { ListItemText, Menu, MenuItem, styled } from "@mui/material";

export const CustomMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    marginTop: 3,
    borderRadius: theme.borderRadius.primary,
    backgroundColor: theme.palette.background.light,
    border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
    minWidth: '117px',
    boxShadow: '0px 1px 2px 0px rgba(15, 20, 30, 0.1), -1px 4px 4px 0px rgba(15, 20, 30, 0.09), -1px 8px 5px 0px rgba(15, 20, 30, 0.05), -2px 14px 6px 0px rgba(15, 20, 30, 0.01), -4px 22px 6px 0px rgba(15, 20, 30, 0)'
  },

  '& .MuiList-root': {
    padding: 12,
  },
}));

export const MenuItemText = styled(ListItemText)(({ theme, name }) => ({
  '& .MuiTypography-root': {
        color: theme.palette.text.main,
      ...theme.typography.body1,
  },
}));

export const GridMenuItem = styled(MenuItem)(({ theme }) => ({
    minHeight: 'auto',
    padding: 0,
  '&:first-of-type': {
    marginBottom: 6,
    },
  '&:last-of-type': {
    marginTop: 6,
  },
}));