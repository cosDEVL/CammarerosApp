const AppError = require('../utils/appError');

module.exports = (allowedRoles) => (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
        return next(new AppError(403, "Access denied"));
    }

    next();
}