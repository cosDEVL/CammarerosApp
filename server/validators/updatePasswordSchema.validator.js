const { z } = require('zod');
const { requiredStringValidator, passwordValidator } = require('./params.validator');

module.exports = z.strictObject({
    oldPassword: requiredStringValidator('Current password is required'),
    newPassword: passwordValidator()
}).refine((data) => data.oldPassword !== data.newPassword, {
    message: "New password must be different from the current password",
    path: ['newPassword']
})

