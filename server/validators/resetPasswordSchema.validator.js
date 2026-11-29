const { z } = require('zod');
const { emailValidator, passwordValidator } = require('./params.validator');

const emailSchema = z.strictObject({
    email: emailValidator()
})

const resetPasswordSchema = z.strictObject({
    password: passwordValidator()
})
module.exports = { emailSchema, resetPasswordSchema  }