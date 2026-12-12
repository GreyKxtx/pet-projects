import { styled } from "@mui/material";
import { LineChart } from "@mui/x-charts";

export const Chart = styled(LineChart)(({ theme }) => ({
    width: '100%',
    height: 350,
    padding: 0,

    '& .MuiMarkElement-root:not(:last-of-type)': {
        display: 'none',
    },

    '& .MuiMarkElement-root': {
        fill: theme.palette.text.main,
        stroke: 'rgba(15, 20, 30, 0.1)',
        strokeWidth: 18,
    },

    '& .MuiChartsAxis-tickContainer .MuiChartsAxis-tickLabel': {
        fill: theme.palette.text.description,
        ...theme.typography.overline,
        textTransform: 'none',
    },

    '& .MuiChartsGrid-line': {
        stroke: theme.palette.border.main,
    },

    '& .MuiChartsAxis-line': {
        display: 'none',
    },

    '& .MuiChartsAxis-tick': {
        display: 'none',
    },

    '& .MuiLineElement-root': {
        stroke: theme.palette.text.main,
    },
}))