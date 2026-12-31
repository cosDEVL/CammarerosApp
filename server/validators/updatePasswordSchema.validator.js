const { z } = require('zod');
const { requiredStringValidator, passwordValidator } = require('./params.validator');

module.exports = z.strictObject({
    currentPassword: requiredStringValidator('Current password is required'),
    newPassword: passwordValidator(),
    confirmNewPassword: passwordValidator()
}).refine((data) => data.oldPassword !== data.newPassword, {
    message: "New password must be different from the current password",
    path: ['newPassword']
}).refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "New password and confirm new password must be equal",
    path: ['newPassword', 'confirmNewPassword']
})

