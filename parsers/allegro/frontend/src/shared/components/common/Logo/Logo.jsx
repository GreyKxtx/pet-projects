import PropTypes from 'prop-types';
import { FaUnity } from "react-icons/fa6";

export default function Logo({onClick}) {
    return (
        <FaUnity className="logo" onClick={onClick ? onClick : () => {}}/>
    );
}

Logo.propTypes = {
    onClick: PropTypes.oneOfType([PropTypes.func, PropTypes.bool]),
}