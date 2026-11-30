const e = require('express');
const router = e.Router();

const verifyAccess = require('../middlewares/verifyAccess.middleware');
const verifyRole = require('../middlewares/verifyRole.middleware');

const { getAllMembers, getMemberById, disableMember, enableMember } = require('../controllers/member.controller');

router.use(verifyAccess, verifyRole(['admin', 'maitre']))

router.get('/', getAllMembers);
router.get('/:memberId', getMemberById);

router.patch('/disable/:memberId', disableMember);
router.patch('/enable/:memberId', enableMember);

module.exports = router;