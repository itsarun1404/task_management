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
