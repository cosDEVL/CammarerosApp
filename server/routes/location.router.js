const e = require('express');
const router = e.Router();

const { validateSchema } = require('../middlewares/validateSchema.middleware');
const locationSchema = require('../validators/locationSchema.validator');

const verifyAccess = require('../middlewares/verifyAccess.middleware');
const verifyRole = require('../middlewares/verifyRole.middleware');

const { getLocations, getLocationById, addLocation, editLocation, disableLocation, enableLocation} = require('../controllers/location.controller');

router.get('/', verifyAccess, getLocations);
router.get('/:locationId', verifyAccess, getLocationById);

router.post('/', verifyAccess, verifyRole(['admin', 'maitre']), validateSchema(locationSchema), addLocation);
router.patch('/:locationId', verifyAccess, verifyRole(['admin', 'maitre']), validateSchema(locationSchema), editLocation);
router.patch('/disable/:locationId', verifyAccess, verifyRole(['admin', 'maitre']), disableLocation);
router.patch('/enable/:locationId', verifyAccess, verifyRole(['admin', 'maitre']), enableLocation);

module.exports = router;