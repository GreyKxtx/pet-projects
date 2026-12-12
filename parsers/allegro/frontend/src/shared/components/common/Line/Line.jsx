import { PropTypes } from "prop-types";
import { CustomDivider } from "./Line.styled";

export default function Line({ color, sx }) {
    return (
        <CustomDivider color={color} sx={sx} />
    )
};

Line.propTypes = {
    color: PropTypes.string,
    sx: PropTypes.object,
}