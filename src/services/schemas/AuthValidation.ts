import * as Yup from 'yup';

export const loginValidationSchema = Yup.object().shape({
    mobile: Yup.string().required('Mobile number is required'),
    password: Yup.string().required('Password is required'),
});