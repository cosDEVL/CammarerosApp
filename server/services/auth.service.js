const bcrypt = require('bcryptjs');
const AppError = require('../utils/appError');
const authRepo = require('../repositories/auth.repository');
const tokenRepo = require("../repositories/token.repository");
const { createEasyToken, hashToken} = require("../utils/token");

const createMaitreToken = async () => {

  const maitreToken = createEasyToken();
  const hashMaitreToken = hashToken(maitreToken);

  await tokenRepo.insertHashMaitreToken(hashMaitreToken);

  return maitreToken;

}

const checkMaitreTokenStatus = async (token) => {

    const maitreTokenHash = hashToken(token);

    const tokenStatus = await tokenRepo.checkHashMaitreTokenStatus(maitreTokenHash);

    if (!tokenStatus) throw new AppError(400, "Invalid or expired invite token");

}

const registerMaitre = async ({ name, lastname, phone, email, password }, maitreToken) => {

    const passwordHash = await bcrypt.hash(password, 10);
    const tokenHash = hashToken(maitreToken);

    const user = await authRepo.createMaitre({ name, lastname, phone, email, passwordHash, tokenHash })

    if (!user) throw new AppError(400, "Invalid or expired invite token");

    return user;

}

const registerUser = async ({ name, lastname, phone, email, password, inviteCode }) => {

  const inviteCodeDB = await authRepo.getInviteCode();

  if (inviteCode !== inviteCodeDB)
    throw new AppError(400, "Enter the correct invite code");

  const passwordHash = await bcrypt.hash(password, 10);

  return await authRepo.createUser({name, lastname, phone, email, passwordHash});
}

const loginUser = async ({ email, password }) => {

  const user = await authRepo.getAuthenticatedUser(email);

  if (
    !user ||
    !(await bcrypt.compare(password, user.password_hash))
  ) throw new AppError(401, "Email or Password incorrect");

  if (!user.is_active) throw  new AppError(403, "Access denied")

  const { id, name, lastname, phone, role } = user;
  return { id, name, lastname, phone, email: user.email, role };
}


module.exports = { createMaitreToken, checkMaitreTokenStatus, registerMaitre, registerUser, loginUser };
