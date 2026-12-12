import PropTypes from 'prop-types';
import { DialogWrapper } from "./Dialog.styled";

export default function Dialog({ isOpen, onClose, children, size }) {
    return (
        <DialogWrapper size={size} open={isOpen} onClose={onClose}>
            {children}
        </DialogWrapper>
  );
}

Dialog.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.any,
  size: PropTypes.string,
};