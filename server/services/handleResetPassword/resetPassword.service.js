const bcrypt = require('bcryptjs');
const AppError = require('../../utils/appError');
const { resetForgottenPassword } = require('../../repositories/auth.repository');
const {hashToken} = require("../../utils/token");


module.exports = async (resetToken, newPassword) => {

    const hashResetToken = hashToken(resetToken);
    const newPasswordHash = await bcrypt.hash(newPassword, 10);

    const resetPasswordTxResult = await resetForgottenPassword(hashResetToken, newPasswordHash);
    if (!resetPasswordTxResult) throw new AppError(400, "Invalid or expired reset token");

}