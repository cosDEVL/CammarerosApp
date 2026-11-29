const express = require('express');
const router = express.Router();

const { validateSchema } = require('../middlewares/validateSchema.middleware');
const { registerFormSchema, loginFormSchema, maitreRegisterFormSchema} = require('../validators/authSchema.validator');
const { emailSchema, resetPasswordSchema } = require('../validators/resetPasswordSchema.validator');

const verifyRefresh = require('../middlewares/verifyRefresh.middleware');
const verifyAccess = require('../middlewares/verifyAccess.middleware');
const verifyRole = require('../middlewares/verifyRole.middleware');

const { registerUser, loginUser, logoutUser, forgotPassword, resetPassword, refreshToken, registerMaitre,
    createMaitreToken, checkMaitreTokenStatus
} = require("../controllers/auth.controller");


router.post('/maitre/invites', verifyAccess, verifyRole(['admin', 'maitre']), createMaitreToken);
router.get('/maitre/invites/check/:maitreToken', checkMaitreTokenStatus);
router.post('/maitre/register/:maitreToken', validateSchema(maitreRegisterFormSchema), registerMaitre);

router.post('/register', validateSchema(registerFormSchema), registerUser);
router.post('/login', validateSchema(loginFormSchema), loginUser);
router.post('/logout', logoutUser);

router.post('/forgot-password', validateSchema(emailSchema), forgotPassword);
router.patch('/reset-password/:resetToken', validateSchema(resetPasswordSchema), resetPassword);

router.post('/refresh', verifyRefresh, refreshToken);

module.exports = router;
