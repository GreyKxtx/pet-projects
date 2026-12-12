// SellersDialog.jsx
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import FormButton from 'shared/components/buttons/FormButton';
import Dialog from "shared/components/dialog/Dialog";
import DialogActions from 'shared/components/dialog/DialogActions';
import DialogForm from 'shared/components/dialog/DialogForm';
import DialogTitle from 'shared/components/dialog/DialogTitle';
import InputField from 'shared/components/dialog/InputField';

export default function SellersDialog({ isOpen, onClose, seller, onSave }) {
    // Сабмит
    const onSubmit = async (values) => {
        console.log('[SellersDialog] form values =>', values);
        // Вызываем onSave (из пропсов)
        await onSave(values);

        resetForm();
        onClose();
    };

    // formik
    const formik = useFormik({
        initialValues: {
            sellerName: seller?.sellerName ?? '',
            sellerType: seller?.sellerType ?? '',
            sellerLink: seller?.sellerLink ?? '',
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
        resetForm
    } = formik;

    const dialogTitle = seller ? `Edit seller: ${seller.sellerName}` : 'Add new seller';

    return (
        <Dialog isOpen={isOpen} onClose={onClose}>
            <DialogTitle title={dialogTitle} />
            <DialogForm formId='seller' onSubmit={handleSubmit}>
                <InputField
                    fullWidth
                    placeholder='Name'
                    name="sellerName"
                    value={values.sellerName}
                    onChange={handleChange}
                    error={!!errors.sellerName}
                    helperText={touched.sellerName && errors.sellerName}
                />

                <InputField
                    fullWidth
                    placeholder='Type'
                    name="sellerType"
                    value={values.sellerType}
                    onChange={handleChange}
                    error={!!errors.sellerType}
                    helperText={touched.sellerType && errors.sellerType}
                />

                <InputField
                    fullWidth
                    placeholder='Link'
                    name="sellerLink"
                    value={values.sellerLink}
                    onChange={handleChange}
                    error={!!errors.sellerLink}
                    helperText={touched.sellerLink && errors.sellerLink}
                />

                <DialogActions>
                    <FormButton
                        type='button'
                        color='secondary'
                        onClick={() => {
                            resetForm();
                            onClose();
                        }}
                    >
                        Cancel
                    </FormButton>
                    <FormButton formId='seller'>
                        {seller ? 'Save' : 'Add'}
                    </FormButton>
                </DialogActions>
            </DialogForm>
        </Dialog>
    );
}

SellersDialog.propTypes = {
    seller: PropTypes.object,      // Если есть -> Edit, иначе -> Add
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired, // из родителя
};
