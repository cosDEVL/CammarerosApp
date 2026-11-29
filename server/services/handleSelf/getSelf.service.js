const {getSelf} = require("../../repositories/self.repository");

module.exports = async (userId) => {

    return await getSelf(userId);

}