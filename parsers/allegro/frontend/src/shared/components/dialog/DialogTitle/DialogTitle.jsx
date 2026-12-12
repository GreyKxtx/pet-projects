import PropTypes from 'prop-types';
import { Description, TextWrapper, Title, Wrapper } from './DialogTitle.styled';

export default function DialogTitle({ title, children, description }) {
  return (
    <Wrapper title={title}>
      <TextWrapper>
        {title && <Title variant='h5'>{title}</Title>}
        {description && <Description>{description}</Description>}
      </TextWrapper>
      {children}
    </Wrapper>
  );
}

DialogTitle.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  children: PropTypes.any,
};