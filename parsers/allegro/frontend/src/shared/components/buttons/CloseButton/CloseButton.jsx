import PropTypes from 'prop-types';
import { CustomIconButton, CloseIcon } from './CloseButton.styled';

export default function CloseButton({ onClick, disabled = false }) {
  return (
    <CustomIconButton disabled={disabled} onClick={onClick} aria-label="more">
      <CloseIcon />
    </CustomIconButton>
  );
}

CloseButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};