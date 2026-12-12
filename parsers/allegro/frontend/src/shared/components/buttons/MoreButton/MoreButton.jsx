import PropTypes from 'prop-types';
import { CustomIconButton, MoreIcon } from './MoreButton.styled';

export default function MoreButton({ onClick, disabled = false }) {
  return (
    <CustomIconButton disabled={disabled} onClick={onClick} aria-label="more">
      <MoreIcon />
    </CustomIconButton>
  );
}

MoreButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};