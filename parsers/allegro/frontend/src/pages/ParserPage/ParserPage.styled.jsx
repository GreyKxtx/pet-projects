// ParserPage.styled.jsx
import { styled, Button } from "@mui/material";  // Импорт Button из MUI

// Существующие стилизованные компоненты
export const MainGrid = styled('div')(({ theme }) => ({
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 42,
    marginTop: 21,

    '& .category': {
        maxHeight: 430,
        width: 'calc((100% - 42px)/2)',
    },

    '& .grid': {
        paddingBottom: 24,
    },
}));

export const InfoGrid = styled('div')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
}));

// Добавление ActionButton
export const ActionButton = styled(Button)(({ theme }) => ({
    backgroundColor: '#1976d2', // Синий цвет кнопки
    color: 'Black',
    padding: '10px 20px',
    borderRadius: '4px',
    fontSize: '16px',
    textTransform: 'none', // Чтобы текст не был преобразован в верхний регистр
    transition: 'background-color 0.3s ease',

    '&:hover': {
        backgroundColor: '#1565c0', // Темнее при наведении
    },

    '&:disabled': {
        backgroundColor: '#90caf9', // Светло-синий, когда отключено
        cursor: 'not-allowed',
    },
}));
