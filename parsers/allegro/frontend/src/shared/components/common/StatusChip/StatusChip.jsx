import PropTypes from 'prop-types';
import { Status } from "./StatusChip.styled";

const statusColor = {
    'in Progress': 'progress',
    Done: 'success',
    Error: 'error',
    Ready: 'ready',
    OK: 'success',
};

export default function StatusChip({ status }) {
    return (
        <Status label={status} status={statusColor[status]}/>
    )
}

StatusChip.propTypes = {
    status: PropTypes.string,
}