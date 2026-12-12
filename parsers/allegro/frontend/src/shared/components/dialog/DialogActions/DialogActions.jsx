import PropTypes from 'prop-types';
import { Actions } from './DialogActions.styled';

export default function DialogFormAction({ children }) {
  return <Actions >{children}</Actions>;
}

DialogFormAction.propTypes = {
  children: PropTypes.oneOfType([PropTypes.element, PropTypes.node, PropTypes.array]),
};