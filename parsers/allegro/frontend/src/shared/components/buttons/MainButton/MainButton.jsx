import PropTypes from 'prop-types';
import { CustomButton } from "./MainButton.styled";

export default function MainButton({
    type = 'button',
    children,
    onClick,
    disabled = false,
    role,
    component,
    formId,
}) {
    return (
        <CustomButton component={component} form={formId} role={role} type={type} onClick={onClick} disabled={disabled}>
            {children}
        </CustomButton>
    )
};

MainButton.propTypes = {
    type: PropTypes.string,
    component: PropTypes.string,
    children: PropTypes.any,
    any: PropTypes.any,
    onClick: PropTypes.func,
    disabled: PropTypes.bool,
    formId: PropTypes.string,
}