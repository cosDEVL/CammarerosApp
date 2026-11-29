const {z} = require("zod");

const requiredStringValidator = (msg) => {
    return z.string().trim().min(1, msg);
}

const phoneValidator = () => {
    return z.string().trim().regex(/^\d{10}$/, 'The phone number must have 10 digits');
}

const emailValidator = () => {
    return z.email({ pattern: z.regexes.email }).trim().min(1, 'Email required').toLowerCase();
}

const passwordValidator = () => {
    const msg = 'Password must be between 8 and 20 characters long';
    return z.string().trim().min(8, msg).max(20, msg);
}


module.exports = { requiredStringValidator, phoneValidator, emailValidator, passwordValidator }