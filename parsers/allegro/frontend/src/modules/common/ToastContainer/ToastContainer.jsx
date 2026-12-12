import PropTypes from 'prop-types';
import { StyledToastContainer } from './ToastContainer.styled';

export default function ToastContainer() {
    return (
        <StyledToastContainer
            position="top-right"
            autoClose={3000}
            // Убираем icon={false} и hideProgressBar, не передаем theme
        />
    );
}

// Убираем PropTypes, если они не нужны, или меняем на строку для theme:
ToastContainer.propTypes = {
    theme: PropTypes.string, // если решили использовать theme как строку, например 'light'
};
