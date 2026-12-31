const { z } = require('zod');
const { emailValidator } = require('./params.validator');


module.exports = z.strictObject({
    currentEmail: emailValidator(),
    newEmail: emailValidator()
})