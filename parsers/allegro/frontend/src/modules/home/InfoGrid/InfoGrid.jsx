import PropTypes from 'prop-types';
import { InfoBox } from "./InfoGrid.styled";

export default function InfoGrid({children}) {
    return (
        <InfoBox>
            {children}
        </InfoBox>
    )
}

InfoGrid.propTypes = {
    children: PropTypes.any,
}