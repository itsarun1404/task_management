/** Packages */

/** Config */
import config from "../config"


/** Log-Maintaining in Backend */
export const logData = (data) => {
    try {
        console.log("**************");
        console.log(data)
        console.log("**************");
    } catch (e) {
        console.log("logData_err", e);
    }
}

/** Generate-ReferralCode using userid  */
export const generateReferralCode = (prefix = "GREEN") => {
    try {
        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let code = "";
        let hasNumber = false;

        while (code.length < 4) {
            const char = characters.charAt(Math.floor(Math.random() * characters.length));
            if (/\d/.test(char)) hasNumber = true;
            code += char;
        }

        // If the code has no digit, force replace one random char with a digit
        if (!hasNumber) {
            const digits = "0123456789";
            const digit = digits.charAt(Math.floor(Math.random() * digits.length));
            const pos = Math.floor(Math.random() * 4);
            code = code.substring(0, pos) + digit + code.substring(pos + 1);
        }
        return `${prefix}-${code}`;
    } catch (e) {
        console.log("generateReferralCode_err", e);
        return ''
    }
}

/** Generate-secretkey using userid  */
export const generatesecretKey = (length) => {
    try {
        let result = '';
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const charactersLength = characters.length;
        let counter = 0;
        while (counter < length) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
            counter += 1;
        }
        return result;
    } catch (err) {
        console.log(err, 'generateKey__err')
    }
}

/** Generate a 6-digit random OTP  */
export const generateOTP = () => {
    try {
        return Math.floor(100000 + Math.random() * 900000);
    } catch (e) {
        console.log("generateOTP_err", e);
    }
}

/** First Letter capitalize */
export const capitalize = (s) => {
    if (typeof s !== 'string') return ''
    return s.charAt(0).toUpperCase() + s.slice(1)
}

/** First Letter capitalize */
export const firstCapitalize = (s) => {
    if (typeof s !== 'string') return ''
    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
}

/** String Uppercase */
export const upperCase = (s) => {
    if (isEmpty(s)) return ''
    return s.toUpperCase()
}

export const cnvtBoolean = value => {
    if (typeof value === 'boolean' && value == true) return true;
    if (typeof value === 'boolean' && value == false) return false;
    if (typeof value === 'string' && value == 'true') return true;
    if (typeof value === 'string' && value == 'false') return false;
}

/** Truncate the strings */
export const truncateString = (str, startChars , endChars ) => {
    console.log("truncateString", str);
    str = str.toString();
    if (str.length <= startChars + endChars) return str;
    return `${str.slice(0, startChars)}xxxxx${str.slice(-endChars)}`;
}