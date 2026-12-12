import PropTypes from 'prop-types';
import { Text } from './MenuLabel.styled';

export default function MenuLabel({ open, children }) {
  return <Text open={open}>{children}</Text>;
}

MenuLabel.propTypes = {
  children: PropTypes.any,
  open: PropTypes.bool,
};
