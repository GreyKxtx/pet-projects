import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import FormButton from 'shared/components/buttons/FormButton';
import Dialog from "shared/components/dialog/Dialog";
import DialogActions from 'shared/components/dialog/DialogActions';
import DialogForm from 'shared/components/dialog/DialogForm';
import DialogTitle from 'shared/components/dialog/DialogTitle';
import InputField from 'shared/components/dialog/InputField';

export default function EmployeesDialog({ isOpen, onClose, employee }) {
    const onSubmit = values => {
        console.log(values);
        resetForm();
        onClose();
    };

    const formik = useFormik({
        initialValues: {
            name: employee?.name ?? '',
            email: employee?.email ?? '',
            password: employee?.password ?? '',
        },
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
        <Dialog isOpen={isOpen} onClose={onClose}>
            <DialogTitle title={employee ? employee.name : 'Add new employee'} />
            <DialogForm formId='employee' onSubmit={handleSubmit} >
                <InputField
                    fullWidth
                    placeholder='Name'
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={touched.name && errors.name}
                />
                <InputField
                    fullWidth
                    placeholder='Email'
                    name="email"
                    type='email'
                    value={values.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={touched.email && errors.email}
                />
                <InputField
                    fullWidth
                    placeholder='Password'
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    error={!!errors.password}
                    helperText={touched.password && errors.password}
                />
                <DialogActions>
                    <FormButton
                        type='button'
                        color='secondary'
                        onClick={onClose}
                    >
                        Cancel
                    </FormButton>
                    <FormButton formId='employee'>
                        {employee ? 'Save' : 'Add'}
                    </FormButton>
                </DialogActions>
            </DialogForm>
        </Dialog>
    )
}

EmployeesDialog.propTypes = {
    employee: PropTypes.object,
    isOpen: PropTypes.bool,
    onClose: PropTypes.func,
};