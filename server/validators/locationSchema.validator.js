const { z } = require('zod');
const { requiredStringValidator } = require('./params.validator');

module.exports = z.strictObject({
    name: requiredStringValidator('Location name is required'),
    address: requiredStringValidator('Location address is required'),
    municipality: requiredStringValidator('Location municipality is required')
})