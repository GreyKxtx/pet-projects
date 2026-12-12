import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { LuChevronDown, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { Date } from './Calendar.styled';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers';
import calendarPopperStyles from './calendarPopperStyles';

export default function Calendar(props) {
    const {
        disabled,
        value,
        onChange,
        disableFuture,
        disablePast,
        minDate,
    } = props;

    delete props.ownerState;

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Date
                disableFuture={disableFuture}
                minDate={minDate}
                disablePast={disablePast}
                format="DD-MM-YYYY"
                value={dayjs(value).isValid() ? dayjs(value, "DD-MM-YYYY") : null}
                onChange={onChange}
                disabled={disabled}
                dayOfWeekFormatter={(weekday) => `${weekday.format('ddd')}`}
                slots={{
                    openPickerIcon: LuChevronDown,
                    nextIconButton: LuChevronRight,
                    previousIconButton: LuChevronLeft,
                    switchViewIcon: LuChevronDown,
                }}
                slotProps={{
                    popper: {
                        sx: calendarPopperStyles,
                    },
                }}
            />
        </LocalizationProvider>
    );
}

Calendar.propTypes = {
    value: PropTypes.any,
    onChange: PropTypes.func.isRequired,
    disableFuture: PropTypes.bool,
    disablePast: PropTypes.bool,
    disabled: PropTypes.bool,
    minDate: PropTypes.any,
};
