import * as yup from 'yup';

export const schema = yup.object().shape({
    name: yup.string().required('Name is required'),
    email: yup.string().required('Email is required'),
    number: yup.number().required('Number is required'),
});