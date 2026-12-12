import PropTypes from 'prop-types';
import { useFormik } from "formik";
import { toast } from "react-toastify";
import FormButton from "shared/components/buttons/FormButton";
import Dialog from "shared/components/dialog/Dialog";
import DialogActions from "shared/components/dialog/DialogActions";
import DialogForm from "shared/components/dialog/DialogForm";
import InputField from "shared/components/dialog/InputField";
import Notification from "shared/components/Notification";

export default function ChangePasswordDialog({ oldPassword, isOpen, onClose }) {
    const onSubmit = values => {
        if (values.oldPassword !== oldPassword) {
            toast.error(<Notification type="error" description="Old password is incorrect" />);
            return;
        };
        console.log(values);
        resetForm();
        onClose();
    }

    const formik = useFormik({
        initialValues: {
            oldPassword: '',
            newPassword: '',
            repeatPassword: '',
        },
        onSubmit
    })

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
            <DialogForm formId="change password" onSubmit={handleSubmit}>
                <InputField
                    fullWidth
                    name="oldPassword"
                    placeholder='Old password'
                    value={values.oldPassword}
                    onChange={handleChange}
                    error={!!errors.oldPassword}
                    helperText={touched.oldPassword && errors.oldPassword}
                />
                <InputField
                    fullWidth
                    name="newPassword"
                    placeholder='New password'
                    value={values.newPassword}
                    onChange={handleChange}
                    error={!!errors.newPassword}
                    helperText={touched.newPassword && errors.newPassword}
                />
                <InputField
                    fullWidth
                    name="repeatPassword"
                    placeholder='Repeat new password'
                    value={values.repeatPassword}
                    onChange={handleChange}
                    error={!!errors.repeatPassword}
                    helperText={touched.repeatPassword && errors.repeatPassword}
                />
                <DialogActions>
                    <FormButton
                        type='button'
                        color='secondary'
                        onClick={onClose}
                    >
                        Cancel
                    </FormButton>
                    <FormButton formId='change password'>
                        Save
                    </FormButton>
                </DialogActions>
            </DialogForm>
        </Dialog>
    )
}

ChangePasswordDialog.propTypes = {
    oldPassword: PropTypes.string,
    isOpen: PropTypes.func,
    onClose: PropTypes.func,
}