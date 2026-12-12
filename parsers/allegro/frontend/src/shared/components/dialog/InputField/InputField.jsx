import { PropTypes } from "prop-types";
import { Field } from "./InputField.styled";

export default function InputField({
    onChange,
    title,
    name,
    type = 'text',
    value,
    placeholder,
    error,
    helperText,
    disabled,
    min,
    max,
    multiline, 
    minRows,
    maxRows,
    onBlur,
    autoComplete,
    accept,
    forLabel,
    component,
}) {
    return (
        <Field
            fullWidth
            onChange={onChange}
            title={title}
            name={name}
            type={type}
            accept={accept}
            value={value}
            error={error}
            helperText={helperText}
            disabled={disabled}
            inputProps={{ min, max }}
            placeholder={placeholder}
            multiline={multiline}
            minRows={minRows}
            maxRows={maxRows}
            onBlur={onBlur}
            autoComplete={autoComplete}
            component={component}
            htmlFor={forLabel}
        />
    );
}

InputField.propTypes = {
    onChange: PropTypes.func,
    onBlur: PropTypes.func,
    title: PropTypes.string,
    name: PropTypes.string,
    type: PropTypes.string,
    value: PropTypes.any,
    placeholder: PropTypes.string,
    error: PropTypes.bool,
    helperText: PropTypes.string,
    disabled: PropTypes.bool,
    min: PropTypes.number,
    max: PropTypes.number,
    multiline: PropTypes.bool,
    minRows: PropTypes.number,
    maxRows: PropTypes.number,
    autoComplete: PropTypes.string,
    accept: PropTypes.string,
    component: PropTypes.string,
    forLabel: PropTypes.string,
}