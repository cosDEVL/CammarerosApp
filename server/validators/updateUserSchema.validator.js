const { z } = require('zod');
const { requiredStringValidator, phoneValidator, emailValidator } = require('./params.validator');


module.exports = z.strictObject({
    name: requiredStringValidator('Name required'),
    lastname: requiredStringValidator('Last name required'),
    phone: phoneValidator(),
    email: emailValidator()
})