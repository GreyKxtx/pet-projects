import { createTheme } from '@mui/material';
import palette from './theme/palettes';

export const theme = createTheme({
    typography: {
        fontFamily: ['Inter', 'sans-serif'].join(','),
        h1: {
            fontSize: '64px',
            fontWeight: 600,
            lineHeight: 96 / 64,
            letterSpacing: '-0.01em',
        },
        h2: {
            fontSize: '34px',
            fontWeight: 500,
            lineHeight: 48 / 32,
        },
        h3: {
            fontSize: '20px',
            fontWeight: 600,
            lineHeight: 30 / 20,
        },
        h4: {
            fontSize: '16px',
            fontWeight: 600,
            lineHeight: 24 / 16,
        },
        h5: {
            fontSize: '24px',
            fontWeight: 600,
            lineHeight: 36 / 24,
        },
        title1: {
            fontSize: '40px',
            fontWeight: 600,
            lineHeight: 44 / 40,
        },
        title2: {
            fontSize: '20px',
            fontWeight: 500,
            lineHeight: 30 / 20,
        },
        subtitle1: {
            fontSize: '16px',
            fontWeight: 700,
            lineHeight: 24 / 16,
        },
        subtitle2: {
            fontSize: '18px',
            fontWeight: 400,
            lineHeight: 27 / 18,
        },
        body1: {
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: 24 / 16,
        },
        body2: {
            fontSize: '14px',
            fontWeight: 500,
            lineHeight: 19.6 / 14,
        },
        overline: {
            fontSize: '13px',
            fontWeight: 400,
            lineHeight: 19.5 / 13,
        },
        caption: {
            fontSize: '12px',
            fontWeight: 500,
            lineHeight: 18 / 12,
        },
    },
    palette: palette['light'],
    borderLine: {
        primary: '1px solid'
    },
    borderRadius: {
        primary: '8px',
        secondary: '20px',
    },
    breakpoints: {
        values: {
            desktop: 1920,
        },
    },
    transitions: {
        main: ' 200ms ease-in-out',
    },
})