const resToClient = require("../utils/resToClient");
const clearCookies = require('../services/handleCookies/clearCookie.service');
const { updateSelfData, updateSelfEmail, updateSelfPassword } = require('../services/handleSelf/updateSelf.service');
const disableUser = require('../services/handleSelf/disableSelf.service')
const getSelf = require('../services/handleSelf/getSelf.service');
const AppError = require('../utils/appError');

const updateSelf = async (req, res, next) => {

    const { id } = req.user;

    const updatedUser = await updateSelfData(id, req.formData);

    resToClient(res, 200, 'ok', 'User data updated successfully', { user: updatedUser });
}

const disableSelf = async (req, res, next) => {

    const { id } = req.user;

    const disabledSelf = await disableUser(id);

    await clearCookies(res);

    resToClient(res, 200, 'ok', 'User disabled successfully', { user: disabledSelf });
}

const updateEmail = async (req, res, next) => {
    const { id } = req.user; 

    const updatedUser = await updateSelfEmail(id, req.formData);

    resToClient(res, 200, 'ok', 'User Email updated successfully', { user: updatedUser });
}

const updatePassword = async (req, res, next) => {

    const { id } = req.user;

    await updateSelfPassword(id, req.formData);

    await clearCookies(res);

    resToClient(res, 200, 'ok', 'Password updated successfully');
}

const getSelfData = async (req, res, next) => {

    const user = await getSelf(req.user.id);

    if (!user) {
        await clearCookies(res);
        return next(new AppError(403, "Account disabled. Please contact the maitre"))
    }

    resToClient(res, 200, "ok", "User data retrieved successfully", { user })
}

module.exports = {
    updateSelf, disableSelf, updateEmail, updatePassword, getSelfData
}