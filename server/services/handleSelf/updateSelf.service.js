const { updateSelf, getHashPasswordToCompare, updatePassword, updateEmail, getEmailById } = require("../../repositories/self.repository");
const bcrypt = require('bcryptjs');
const AppError = require('../../utils/appError');


const updateSelfData = async (userId, { name, lastname, phone }) => {

    const updatedUser = await updateSelf(userId, { name, lastname, phone });

    if ( !updatedUser ) throw new AppError(404, "Cannot perform this request");

    return updatedUser;
}

const updateSelfEmail = async (userId, { currentEmail, newEmail }) => {

    const {email} = await getEmailById(userId);

    console.log(email)
    console.log(currentEmail)

    if (!email) throw new AppError(404, "Cannot perform this request");
    if (currentEmail !== email) throw new AppError(403, "Current email inserted is incorrect");

    const updatedUser = await updateEmail(userId, newEmail);

    if ( !updatedUser ) throw new AppError(404, "Cannot perform this request");
}

const updateSelfPassword = async (userId, { currentPassword, newPassword, confirmNewPassword }) => {

    if (newPassword !== confirmNewPassword) throw new AppError(403, "Confirm Password is incorrect");

    const selfPasswordToCompare = await getHashPasswordToCompare(userId);

    if (!selfPasswordToCompare) throw new AppError(404, "Cannot perform this request");
    if (!selfPasswordToCompare.is_active) throw new AppError(403, "Access denied");

    if (!(await bcrypt.compare(currentPassword, selfPasswordToCompare.password_hash)))
        throw new AppError(403, "Current password inserted is not correct")

    const newHashPassword = await bcrypt.hash(newPassword, 10);

    await updatePassword(userId, newHashPassword);

}



module.exports = { updateSelfData, updateSelfEmail, updateSelfPassword }