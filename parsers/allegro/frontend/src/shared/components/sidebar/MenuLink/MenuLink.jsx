import PropTypes from 'prop-types';
import { CustomLink } from './MenuLink.styled';

export default function MenuLink({ to, onClick, icon, text}) {
  return (
    <CustomLink to={to} onClick={onClick} activeOptions={{ includeSearch: true }}>
      {icon}
      {text}
    </CustomLink>
  );
}

MenuLink.propTypes = {
  to: PropTypes.string,
  onClick: PropTypes.func,
  icon: PropTypes.element,
  text: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
};