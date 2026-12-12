import PropTypes from 'prop-types';
import { CustomButton, FlexWrapper } from "./QuickActionButton.styled";

export default function QuickActionButton({ onClick, children, className }) {
    return (
        <CustomButton className={className} onClick={onClick}>
            <FlexWrapper>
                {children}
            </FlexWrapper>
        </CustomButton>
    ) 
}

QuickActionButton.propTypes = {
    onClick: PropTypes.func,
    children: PropTypes.any,
    className: PropTypes.string,
};