import { Button, FormControlLabel, ListItemText, Menu, MenuItem, Slider, styled, Typography } from "@mui/material";

export const StyledList = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    maxHeight: 630,
    width: 205,
    marginTop: 3,
    borderRadius: theme.borderRadius.primary,
    backgroundColor: theme.palette.background.light,
    border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
  },

  '& .MuiList-root': {
    padding: '16px 16px 21px 16px',
  },
}));

export const FilterWrapper = styled('div')(({theme}) => ({
  paddingBottom: 8,
  borderBottom: `${theme.borderLine.primary} ${theme.palette.border.main}`,
}))


export const FilterGroupList = styled('div')(({expanded}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  marginBottom: 12,
  maxHeight: expanded ? 144 * 2 : 144,
  overflowY: expanded ? 'auto' : 'hidden',
}));

export const FilterGroupTitle = styled(Typography)(({ theme }) => ({
  marginBottom: 6,
  color: theme.palette.text.description,
}));


export const Item = styled(FormControlLabel)(({ theme, key }) => ({
  alignItems: 'center',
  gap: 4,
  padding: 0,
  margin: 0,
  minHeight: 'auto',
  color: theme.palette.text.main,

  '& .MuiTypography-root': {
    ...theme.typography.body1,
    whiteSpace: 'nowrap',       
    overflow: 'hidden',          
    textOverflow: 'ellipsis',   
  },
}));

export const ExpandButton = styled(Button)(({ theme }) => ({
  width: '100%',
  padding: 0,
  color: theme.palette.success.main,
  ...theme.typography.caption,
  textTransform: 'none',
  backgroundColor: 'transparent',
}));

export const PriceWrapper = styled('div')(({ theme }) => ({
  marginTop: 12,
  paddingBottom: 8,
  borderBottom: `${theme.borderLine.primary} ${theme.palette.border.main}`,
}));

export const PriceRange = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: 8,
  ...theme.typography.caption,
  color: theme.palette.text.main,
}));

export const Price = styled(Slider)(({ theme }) => ({
  padding: '4px 0',

  '& .MuiSlider-thumb': {
    width: '10px',
    height: '10px',

    backgroundColor: theme.palette.background.light,
    border: `2px solid ${theme.palette.success.main}`,
  },

  '& .MuiSlider-rail': {
    height: 2,
    backgroundColor: theme.palette.border.main,
    opacity: 1,
  },

  '& .MuiSlider-mark': {
    backgroundColor: theme.palette.border.main,
  },

  '& .MuiSlider-track': {
    height: 2,
  },
}));

export const ButtonWrapper = styled('div')(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  gap: 24,
}));

export const FilterButton = styled(Button)(({ theme, color }) => ({
  padding: '8px 12px',
  marginTop: 21,
  borderRadius: theme.borderRadius.primary,
  textTransform: 'none',
  ...theme.typography.body2,
  color: color === 'secondary' ? theme.palette.text.main : theme.palette.text.secondary,
  backgroundColor: color === 'secondary' ? theme.palette.background.light : theme.palette.success.main,
  border: `${theme.borderLine.primary} ${color === 'secondary' ? theme.palette.text.main : theme.palette.success.main}`,

  '&:hover': {
    backgroundColor: color === 'secondary' ? theme.palette.background.light : theme.palette.success.dark,
    border: `${theme.borderLine.primary} ${color === 'secondary' ? theme.palette.success.main : theme.palette.success.dark}`,
  }
}))