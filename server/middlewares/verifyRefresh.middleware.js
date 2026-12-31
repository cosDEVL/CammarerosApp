const { findValidRefreshToken } = require("../repositories/token.repository");
const AppError = require("../utils/appError");
const { clearAuthCookie } = require("../utils/cookie");
const { verifyRefreshToken, hashToken } = require("../utils/token");

module.exports = async (req, res, next) => {

  const refreshToken = req.cookies?.refresh_token;
  if (!refreshToken) return next(new AppError(401, "Refresh Token missing"))

  let decoded;

  try {
    
    decoded = verifyRefreshToken(refreshToken);

  } catch (error) {
    clearAuthCookie(res);
    return next(new AppError(401, "Session invalid or expired. Please Log-In again"))
  }

  try {
    
    const hashRefresh = hashToken(refreshToken);
    const session = await findValidRefreshToken(hashRefresh);

    if (!session || session.user_id !== decoded.id) {

      clearAuthCookie(res);
      return next(new AppError(401, "Session invalid or expired. Please Log-In again"))

    }

    req.user = { id: session.user_id, role: session.role }
    req.refreshTokenHash = hashRefresh;
    next();

  } catch (error) {
    return next(err)
  }
}