import Logo from "shared/components/common/Logo";
import { Background, Copyright, FormButton, LoginForm, PasswordButton, PasswordWrapper, Title, Wrapper } from "./LoginPage.styled";
import { useFormik } from "formik";
import InputField from "shared/components/dialog/InputField";
import { useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

export default function LoginPage() {
    const [isHoveredPassword, setIsHoveredPassword] = useState(true);

    const onSubmit = values => {
        console.log(values);
    }

    const formik = useFormik({
        initialValues: {
            name: '',
            password: '',
        },
        onSubmit,
        enableReinitialize: true,
    });

    const onPasswordToggle = () => {
        setIsHoveredPassword(!isHoveredPassword);
    };

    const { values, handleChange, handleSubmit, errors, touched } = formik;

    return (
        <Background>
            <div>
                <Title variant='h1'>
                    SellGlobally ERP
                </Title>
                <Wrapper>
                    <Logo />
                    <LoginForm onSubmit={handleSubmit}>
                        <InputField
                            fullWidth
                            placeholder='Name'
                            name="name"
                            value={values.name}
                            autoComplete="email"
                            onChange={handleChange}
                            error={!!errors.name}
                            helperText={touched.name && errors.name}
                        />
                        <PasswordWrapper>
                            <InputField
                                fullWidth
                                placeholder='Password'
                                name="password"
                                value={values.password}
                                autoComplete="current-password"
                                type={isHoveredPassword ? "password": 'text'}
                                onChange={handleChange}
                                error={!!errors.password}
                                helperText={touched.password && errors.password}
                            />
                            <PasswordButton onClick={onPasswordToggle}>
                                {isHoveredPassword ? <LuEyeOff/> : <LuEye/>}
                            </PasswordButton>
                        </PasswordWrapper>
                        <FormButton type="submit">
                            Sign in
                        </FormButton>
                    </LoginForm>
                </Wrapper>
            </div>
            <Copyright variant="body1">
                Copyright © company MB Vietana 2024
            </Copyright>
        </Background>
    )
}