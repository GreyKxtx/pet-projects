import PropTypes from 'prop-types';
import { FieldWrapper } from "./ProfileInfoForm.styled";
import SettingsFieldTitle from 'shared/components/settings/SettingsFieldTitle';
import { useFormik } from 'formik';
import DialogForm from 'shared/components/dialog/DialogForm';
import InputField from 'shared/components/dialog/InputField';
import MainButton from 'shared/components/buttons/MainButton';
import { useState } from 'react';

export default function ProfileInfoForm({ user, onChangePassword }) {
    const onSubmit = values => {
        console.log(values);
        resetForm();
    };

    const formik = useFormik({
        initialValues: {
            firstName: user?.firstName ?? '',
            lastName: user?.lastName ?? '',
            email: user?.email ?? '',
            password: user?.password ?? '',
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
        <DialogForm formId='user' onSubmit={handleSubmit}>
            <FieldWrapper>
                <SettingsFieldTitle title={'First name'} onSubmit={handleSubmit} />
                <InputField
                    name="firstName"
                    placeholder='First name'
                    value={values.firstName}
                    onChange={handleChange}
                    error={!!errors.firstName}
                    helperText={touched.firstName && errors.firstName}
                />
                <MainButton formId='user' type='submit' disabled={values.firstName === user?.firstName}>Save</MainButton>
            </FieldWrapper>
            <FieldWrapper>
                <SettingsFieldTitle title={'Last name'} onSubmit={handleSubmit} />
                <InputField
                    name="lastName"
                    placeholder='Last name'
                    value={values.lastName}
                    onChange={handleChange}
                    error={!!errors.lastName}
                    helperText={touched.lastName && errors.lastName}
                />
                <MainButton formId='user' type='submit' disabled={values.lastName === user?.lastName}>Save</MainButton>
            </FieldWrapper>
            <FieldWrapper>
                <SettingsFieldTitle title={'Email'} onSubmit={handleSubmit} />
                <InputField
                    name="email"
                    placeholder='Email'
                    value={values.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={touched.email && errors.email}
                />
                <MainButton formId='user' type='submit' disabled={values.email === user?.email}>Save</MainButton>
            </FieldWrapper>
            <FieldWrapper>
                <SettingsFieldTitle title={'Password'} onSubmit={handleSubmit} />
                <InputField
                    name="password"
                    placeholder='Password'
                    value={values.password}
                    type='password'
                    disabled
                    onChange={handleChange}
                    error={!!errors.password}
                    helperText={touched.password && errors.password}
                />
                <MainButton onClick={onChangePassword}>Change password</MainButton>
            </FieldWrapper>
        </DialogForm>
    )
}

ProfileInfoForm.propTypes = {
    user: PropTypes.object,
    onChangePassword: PropTypes.func,
}