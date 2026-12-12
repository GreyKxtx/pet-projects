import { theme } from "shared/styled/customTheme";

const calendarPopperStyles = {
    '.MuiPaper-root': {
        border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
        borderRadius: theme.borderRadius.primary,
        boxShadow: theme.palette.shadows.main,
        backgroundColor: theme.palette.background.light,
        padding: '12px',
        marginTop: '4px',
    },

    '.MuiPickersCalendarHeader-root': {
        padding: 0,
        margin: 0,

        '& .MuiButtonBase-root': {
            '& svg': {
                width: '20px',
                height: '20px',
                stroke: theme.palette.text.main,
                transition: 'stroke 200ms ease-in-out, transform 100ms ease-in-out',
            },

            '&:hover': {
                backgroundColor: 'transparent',

                '& svg': {
                    stroke: theme.palette.success.main,
                },
            }
        }
    },

    '.MuiDateCalendar-root': {
        width: 'auto',
        height: 'auto',
    },

    '.MuiPickersCalendarHeader-label': {
        ...theme.typography.body1,
        fontWeight: 600,
    },

    '.MuiPickersArrowSwitcher-root': {
        '& svg': {
            width: '24px',
            height: '24px',
            stroke: theme.palette.text.main,
            transition: 'stroke 200ms ease-in-out',

            '&:hover': {
                stroke: theme.palette.success.main,
                cursor: 'pointer',
            },
        },
    },

    '.MuiDayCalendar-header': {
        '& span': {
            margin: 0,
            color: theme.palette.text.main,
            ...theme.typography.caption,
        },
        
    },

    '.MuiPickersSlideTransition-root': {
        minHeight: 192,
    },

    '.MuiPickersDay-today': {
        backgroundColor: 'transparent',
        border: `${theme.borderLine.primary} ${theme.palette.border.main}`,
    },

    '.MuiDayCalendar-weekContainer': {
        margin: 0,
    },

    '.MuiPickersDay-root': {
        ...theme.typography.caption,
        margin: 0,
        transition: 'color 200ms ease-in-out',

        '&:hover': {
            color: theme.palette.success.main,
            backgroundColor: 'transparent',
        },
    },

    '.MuiPickersDay-root.Mui-selected': {
        backgroundColor: theme.palette.success.main,

        '&:hover': {
            color: theme.palette.text.secondary,
        },

        '&:hover': {
            backgroundColor: theme.palette.success.main,
        },
    },
};

export default calendarPopperStyles;