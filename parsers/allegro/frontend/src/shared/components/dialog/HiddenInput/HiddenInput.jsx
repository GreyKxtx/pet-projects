import PropTypes from 'prop-types';
import { VisuallyHiddenInput } from "./HiddenInput.styled";

export default function HiddenInput({ type='file', accept, id, onChange,disabled }) {
    return (
        <VisuallyHiddenInput onChange={onChange} type={type} accept={accept} id={id} multiple={false} disabled={disabled} />
    )
}

HiddenInput.propTypes = {
    type: PropTypes.string,
    accept: PropTypes.string,
    id: PropTypes.string,
    onChange: PropTypes.func,
    disabled: PropTypes.bool,
}