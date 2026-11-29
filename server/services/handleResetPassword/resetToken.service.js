const { getUserIdByEmail } = require("../../repositories/auth.repository");
const { hashToken, createEasyToken} = require("../../utils/token");
const { addHashResetToken } = require("../../repositories/token.repository");

module.exports = async (email) => {
    const user = await getUserIdByEmail(email);

    if (!user || !user.is_active) return null;

    const resetToken = createEasyToken();
    const hashResetToken = hashToken(resetToken);

    await addHashResetToken(user.id, hashResetToken);

    return resetToken;

}

