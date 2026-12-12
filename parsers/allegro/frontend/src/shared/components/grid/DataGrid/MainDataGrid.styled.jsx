// src/shared/components/grid/DataGrid/MainDataGrid.styled.jsx

import { styled } from '@mui/material';
import DataGrid from 'react-data-grid';

// Стили для обёртки таблицы
export const GridWrapper = styled('div')(({ theme, marginTop, scrollable }) => ({
  width: '100%',
  height: '100%',
  padding: '0 22px',
  overflow: scrollable ? 'hidden' : 'auto',
  backgroundColor: theme.palette.background.light,
  border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
  borderRadius: theme.borderRadius.primary,
  boxShadow: theme.palette.shadows.main,
  marginTop: marginTop,
  display: 'flex',
  flexDirection: 'column',
}));

// Стили для самой таблицы
export const Grid = styled(DataGrid)(({ theme, label, scrollable, onCellClick }) => ({
  flex: '1 1 auto',
  width: '100%',
  border: 'none',

  '& .rdg-header-row': {
    '& .rdg-cell': {
      padding: '0 12px',
      color: theme.palette.text.description,
      ...theme.typography.h4,
      textTransform: 'none',
      backgroundColor: theme.palette.background.light,
      borderRight: 'none',
      borderBottom: `${theme.borderLine.primary} ${theme.palette.background.translucent}`,
    },
  },

  '& .rdg-row': {
    '& .rdg-cell': {
      display: 'flex',
      alignItems: 'center',
      border: 'none',
      color: theme.palette.text.primary,
      borderBottom: `${theme.borderLine.primary} ${theme.palette.border.main}`,
      ...theme.typography.body1,
      padding: '0 12px',

      '&[aria-selected="true"]': {
        outline: 'none',
      },

      '&.clickable': {
        cursor: onCellClick && 'pointer',
      }
    },

    '& .actions': {
      justifyContent: 'flex-end',
    }
  },

  '& .rdg-row:hover': {
    backgroundColor: theme.palette.background.secondary,
  },

  '& .loader': {
    margin: 'auto',
  },

  '& .no-rows-text': {
    padding: 12,
    ...theme.typography.body1,
    textAlign: 'center',
  },
}));

// Стили для заголовка таблицы
export const LabelWrapper = styled('div')(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '24px 0 12px',
}));

// Стилизация пагинации и выбора количества элементов
export const PaginationContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between', // Разделяет пространство между пагинацией и выбором элементов
  alignItems: 'center',
  marginTop: theme.spacing(2),
  width: '100%',

  // Стили для пагинации
  '& .pagination': {
    display: 'flex',
    listStyle: 'none',
    padding: 0,
    justifyContent: 'center', // Центрирует пагинацию
    flexGrow: 1,
  },

  '& .pagination li': {
    margin: '0 5px',
  },

  '& .pagination li a': {
    padding: '8px 12px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    cursor: 'pointer',
    color: '#000',
    textDecoration: 'none',
    transition: 'background-color 0.3s, color 0.3s',
  },

  '& .pagination li a:hover': {
    backgroundColor: '#007bff',
    color: '#fff',
  },

  '& .pagination li.active a': {
    backgroundColor: '#007bff',
    color: '#fff',
    borderColor: '#007bff',
    cursor: 'default',
  },

  '& .pagination li.disabled a': {
    backgroundColor: '#f0f0f0',
    color: '#6c757d',
    borderColor: '#ccc',
    cursor: 'not-allowed',
  },

  // Стили для выбора количества элементов
  '& .items-per-page': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  '& .items-per-page label': {
    marginRight: theme.spacing(1),
  },

  '& .items-per-page select': {
    padding: '5px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    backgroundColor: '#fff',
    cursor: 'pointer',

    '&:focus': {
      outline: 'none',
      borderColor: '#007bff',
    },
  },
}));

// Стилизация компонента Select
export const Select = styled('select')(({ theme }) => ({
  marginLeft: '10px',
  padding: '5px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  backgroundColor: '#fff',
  cursor: 'pointer',

  '&:focus': {
    outline: 'none',
    borderColor: '#007bff',
  },
}));
