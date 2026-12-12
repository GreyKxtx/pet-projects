import PropTypes from 'prop-types';
import { Form } from "./DialogForm.styled";

export default function DialogForm({formId, onSubmit, children}) {
    return (
        <Form id={formId} onSubmit={onSubmit}>
            {children}
        </Form>
    )
}

DialogForm.propTypes = {
    formId: PropTypes.string.isRequired,
    onSubmit: PropTypes.func.isRequired,
    children: PropTypes.any,
};