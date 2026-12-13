/** Packages */
import * as Yup from 'yup';

/** Services */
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
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?{}[\]~])[A-Za-z\d!@#$%^&*()_\-+=<>?{}[\]~]{8,}$/;

export const login = async (req, res, next) => {
    const schema = Yup.object().shape({

        email: Yup.string()
            .matches(
                /^(?=.{5,50}$)(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,6}))$/,
                'Invalid email address'
            ).required('Email is required'),

        password: Yup.string().
            // .matches(
            //     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/,
            //     'Password must be at least 6 characters, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
            // ).
            required('Password is required')

    });
    console.log("reqwreqwerqwer", req?.body)
    const error = await validator(schema, req.body);
    if (error) return sendResponse(res, { statusCode: 400, success: false, errors: error });
    next();
}

export const loginVerification = async (req, res, next) => {
    console.log("reqData", req?.body)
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


export const resendLoginCode = async (req, res, next) => {
    const schema = Yup.object().shape({

        email: Yup.string()
            .matches(
                /^(?=.{5,50}$)(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,6}))$/,
                'Invalid email address'
            ).required('Email is required'),
    });

    const error = await validator(schema, req.body);
    console.log("resendLoginCode", error);

    if (error) return sendResponse(res, { statusCode: 400, success: false, errors: error });
    next();
}

export const changePassword = async (req, res, next) => {


    const schema = Yup.object().shape({
        otp: Yup.string()
            .required("OTP is required. Please fill in this field.."),

        oldPassword: Yup.string()
            .required("Old password is required. Please fill in this field.."),

        newPassword: Yup.string()
            .matches(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/,
                'Password must be at least 6 characters, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
            ).required('Password is required'),

        confirmPassword: Yup.string()
            .required("Confirm password is required. Please fill in this field..")
            .oneOf([Yup.ref('newPassword'), null], 'The passwords you entered do not match. Please ensure both passwords are the same..'),
    });

    const error = await validator(schema, req.body);
    console.log("req_body_data", req?.body)
    if (error) return sendResponse(res, { statusCode: 400, success: false, errors: error });
    next();
}

export const forgotPassword = async (req, res, next) => {
    try {
        const emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
        const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?{}[\]~])[A-Za-z\d!@#$%^&*()_\-+=<>?{}[\]~]{8,16}$/;
        const method = req.method.toUpperCase();
        console.log("req.body forgotPassword", req.body)
        const schema = Yup.object().shape({
            email: Yup.string()
                .matches(emailRegex, "Please enter a valid email address.")
                .required("Email is required. Please fill in this field.."),

            password: Yup.string().when([], {
                is: () => method === 'PUT',
                then: (schema) =>
                    schema
                        .matches(
                            passwordRegex,
                            "Your password is too weak. Please use at least 8 characters, including one uppercase letter, one number, and one special character."
                        )
                        .required("Password is required. Please fill in this field.."),
                otherwise: (schema) => schema.notRequired(),
            }),

            confirmPassword: Yup.string().when("password", {
                is: (val) => method === 'PUT' && !!val,
                then: (schema) =>
                    schema
                        .oneOf(
                            [Yup.ref('password'), null],
                            "The passwords you entered do not match. Please ensure both passwords are the same.."
                        )
                        .required("Confirm password is required. Please fill in this field.."),
                otherwise: (schema) => schema.notRequired(),
            }),

            otp: Yup.string().when([], {
                is: () => method === 'PUT',
                then: (schema) =>
                    schema.required("OTP is required. Please fill in this field.."),
                otherwise: (schema) => schema.notRequired(),
            }),
        });

        // Validate the request
        const error = await validator(schema, req.body);

        if (error) {
            return sendResponse(res, {
                statusCode: 400,
                success: false,
                errors: error,
            });
        }

        next();
    } catch (e) {
        console.log("forgotPassword__Err", e)
    }
}

export const fileValidation = (attachment) => {
    const specialCharRegex = /[!@#$%^&*":{}<>]/
    let error = {};
    let validFile = ["png", "gif", "jpeg", "jpg", "mp4"]
    console.log("attachmentattachment", attachment);
    if (attachment.length > 1) {
        attachment.map((file) => {
            var filesize = file.size;
            var fileExtention = file.name.split(".")
            const fileType = file.name.split(".")[file.name.split(".").length - 1]
            if (!validFile.some((val) => fileType?.includes(val))) {
                error["ChatImage"] = "Select Valid File";
            } else if (filesize > 3000000 || filesize < 2) {                       //3000 kb in bytes 3000000
                error["ChatImage"] = "Image Size should be less than 3000 Kb";
            } else if (fileExtention.length > 2) {
                error["ChatImage"] = "Select Valid File";
            } else if (specialCharRegex.test(fileExtention[0])) {
                error["ChatImage"] = "Select Valid file with valid file name"
            } else if (file.name.length > 15) {
                error["ChatImage"] = "Select Valid file with valid file length"
            }
        })
    }
    else {
        var filesize = attachment.size;
        var fileExtention = attachment.name.split(".")
        const fileType = attachment.name.split(".")[attachment.name.split(".").length - 1]
        console.log("fileExtention", fileType)
        if (!validFile.some((val) => fileType?.includes(val))) {
            error["ChatImage"] = "Select Valid File.";
        } else if (filesize > 3000000) {
            error["ChatImage"] = "Image Size should be less than 3000 Kb";
        } else if (fileExtention.length > 2) {
            error["ChatImage"] = "Select Valid File";
        } else if (specialCharRegex.test(fileExtention[0])) {
            error["ChatImage"] = "Select Valid file with valid file name"
        } else if (attachment.name.length > 15) {
            error["ChatImage"] = "Select Valid file with valid file name"
        }
    }
    console.log("errorerrorerror", error);
    return Object.keys(error).length > 0 ? { status : true , errors : error } : { status: false, errors : {} }
}