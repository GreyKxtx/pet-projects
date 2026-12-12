import PropTypes from 'prop-types';
import { CustomButton } from "./FormButton.styled";

export default function FormButton({
    type = 'submit',
    children,
    onClick,
    color,
    formId,
}) {
    return (
        <CustomButton form={formId} type={type} onClick={onClick} color={color}>
            {children}
        </CustomButton>
    )
};

FormButton.propTypes = {
    type: PropTypes.string,
    children: PropTypes.any,
    onClick: PropTypes.func,
    color: PropTypes.oneOf(['secondary', 'error', 'primary']),
    formId: PropTypes.string,
}