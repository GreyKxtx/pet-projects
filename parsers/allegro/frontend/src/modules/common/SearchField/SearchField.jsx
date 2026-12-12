// SearchField.jsx
import PropTypes from 'prop-types';
import InputField from "shared/components/dialog/InputField";
import { SearchForm } from "./SearchField.styled";
import FormButton from "shared/components/buttons/FormButton";
import { useFormik } from 'formik';

export default function SearchField({ onClick, buttonText, placeholder, buttonColor, disabled }) {
    const onSubmit = (values, { resetForm }) => {
        onClick(values.field);
        resetForm();
    }

    const formik = useFormik({
        initialValues: {
            field: '',
        },
        // validationSchema: parser && validateDate, // Раскомментируйте при необходимости
        onSubmit,
        enableReinitialize: true,
    });

    const {
        handleSubmit,
        values,
        handleChange,
        touched,
        errors,
        resetForm,
    } = formik;

    return (
        <SearchForm onSubmit={handleSubmit}>
            <InputField
                fullWidth
                placeholder={placeholder}
                name="field"
                value={values.field}
                onChange={handleChange}
                error={!!errors.field}
                disabled={disabled}
                helperText={touched.field && errors.field}
            />
            <FormButton type="submit" color={buttonColor} disabled={disabled || !values.field}>
                {buttonText}
            </FormButton>
        </SearchForm>
    )
}

SearchField.propTypes = {
    onClick: PropTypes.func.isRequired,
    buttonText: PropTypes.string.isRequired,
    placeholder: PropTypes.string,
    buttonColor: PropTypes.string,
    disabled: PropTypes.bool,
};
