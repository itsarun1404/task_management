/** Packages */
import * as Yup from 'yup';

/** Sevices */
import { sendResponse } from '../../Sevices/response';

const validator = async (schema, data) => {
    try {
        // console.log("validatorvalidator", data);
        await schema.validate(data, { abortEarly: false });
        return false;
    } catch (error) {
        return error.inner.reduce((acc, err) => {
            acc[err.path] = err.message;
            return acc;
        }, {});
    }
}

export const registration = async (req, res, next) => {

    console.log("reqreqreqreq valid", req.body)
    const schema = Yup.object().shape({

        firstName: Yup.string()
            .max(50, 'First name cannot exceed 50 characters')
            .required('First name is required'),

        lastName: Yup.string()
            .max(50, 'Last name cannot exceed 50 characters')
            .required('Last name is required'),

        email: Yup.string()
            .matches(
                /^(?=.{5,50}$)(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,6}))$/,
                'Invalid email address'
            ).required('Email is required'),

        password: Yup.string()
            .matches(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/,
                'Password must be at least 6 characters, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
            ).required('Password is required'),

        confirmPassword: Yup.string()
            .oneOf([Yup.ref('password'), null], 'Confirm Password not same as password')
            .required('Confirm Password is required'),

        mobileNumber: Yup.string()
            .required('Mobile Number is required'),

        countryCode: Yup.string().required(),

        dob: Yup.string()
            .required('Date of birth is required')
            .max(new Date(), 'Date of birth cannot be in the future')
        // .max(subYears(new Date(), 18), 'You must be at least 18 years old')

    });

    const error = await validator(schema, req.body);
    console.log("registration_error", error);

    if (error) return sendResponse(res, { statusCode: 400, success: false, errors: error });
    next();
};


export const login = async (req, res, next) => {
    console.log("req login", req.body)
    const schema = Yup.object().shape({

        email: Yup.string()
            .matches(
                /^(?=.{5,50}$)(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,6}))$/,
                'Invalid email address'
            ).required('Email is required'),

        password: Yup.string()
            // .matches(
            //     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/,
            //     'Password must be at least 6 characters, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
            // )
            .required('Password is required'),

    });

    const error = await validator(schema, req.body);
    console.log("validateLogin", error);

    if (error) return sendResponse(res, { statusCode: 400, success: false, errors: error });
    next();
}


export const loginVerification = async (req, res, next) => {
    const schema = Yup.object().shape({

        email: Yup.string()
            .matches(
                /^(?=.{5,50}$)(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,6}))$/,
                'Invalid email address'
            ).required('Email is required'),

        password: Yup.string()
            .matches(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/,
                'Password must be at least 6 characters, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
            ).required('Password is required'),

        otp: Yup.string()
            .required('OTP is required')
            .max(6, 'Enter a valid OTP')
            .matches(/^\d{4,6}$/, 'OTP must be 4 to 6 digits')


    });

    const error = await validator(schema, req.body);
    console.log("loginVerification", error);

    if (error) return sendResponse(res, { statusCode: 400, success: false, errors: error });
    next();
}