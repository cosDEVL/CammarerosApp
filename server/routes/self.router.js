const express = require('express');
const router = express.Router();

const { validateSchema } = require('../middlewares/validateSchema.middleware');
const updateUserSchema = require('../validators/updateUserSchema.validator');
const updateEmailSchema = require('../validators/updateEmailSchema.validator');
const updatePasswordSchema = require('../validators/updatePasswordSchema.validator');
const { updateSelf, disableSelf, updateEmail, updatePassword, getSelfData } = require("../controllers/self.controller");
const verifyAccess = require('../middlewares/verifyAccess.middleware');
const verifyRole = require('../middlewares/verifyRole.middleware');

router.get('/data', verifyAccess, getSelfData);

router.patch('/update-self', verifyAccess, validateSchema(updateUserSchema), updateSelf);
router.patch('/disable-self', verifyAccess, verifyRole(['user']), disableSelf); //soft-delete
router.patch('/update-self-email', verifyAccess, validateSchema(updateEmailSchema), updateEmail)
router.patch('/update-self-password', verifyAccess, validateSchema(updatePasswordSchema), updatePassword);


module.exports = router;