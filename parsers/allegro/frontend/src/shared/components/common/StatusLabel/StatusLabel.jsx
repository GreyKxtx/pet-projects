import PropTypes from 'prop-types';
import InfoBoxTitle from "../InfoBoxTitle";
import { StatusWrapper } from "./StatusLabel.styled";
import StatusChip from '../StatusChip';

export default function StatusLabel({ status }) {
    return (
        <StatusWrapper>
            <InfoBoxTitle>Status:</InfoBoxTitle>
            <StatusChip status={status} />
        </StatusWrapper>
    )
};

StatusLabel.propTypes = {
    status: PropTypes.string,
}