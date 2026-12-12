import PropTypes from 'prop-types';
import { Title } from "./InfoBoxTitle.styled";

export default function InfoBoxTitle({ children, variant = 'h4' }) {
    return (
        <Title variant={variant} >
            {children}
        </Title>
    )
}

InfoBoxTitle.propTypes = {
    children: PropTypes.string,
    variant: PropTypes.string,
}