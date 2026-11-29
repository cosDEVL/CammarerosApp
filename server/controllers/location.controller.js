const resToClient = require('../utils/resToClient');
const locationService = require('../services/location.service');

const getLocations = async (req, res, next) => {
    const locations = await locationService.getLocations(req.user.role);
    resToClient(res, 200, 'ok', 'Locations loaded successfully', { locations });
}

const getLocationById = async (req, res, next) => {
    const location = await locationService.getLocationById(req.params.locationId, req.user.role);
    resToClient(res, 200, 'ok', 'Location loaded successfully', { location });
}

const addLocation = async (req, res, next) => {
    const location = await locationService.addNewLocation(req.formData);
    resToClient(res, 201, 'ok', 'Location created successfully', { location });
}

const editLocation = async (req, res, next) => {
    const location = await locationService.editLocation(req.formData, req.params.locationId);
    resToClient(res, 200, 'ok', 'Location updated successfully', { location });
}

const disableLocation = async (req, res, next) => {
    const location = await locationService.disableLocation(req.params.locationId);
    resToClient(res, 200, 'ok', 'Location disabled successfully', { location });
}

const enableLocation = async (req, res, next) => {
    const location = await locationService.enableLocation(req.params.locationId);
    resToClient(res, 200, 'ok', 'Location enabled successfully', { location });
}

module.exports = { getLocations, getLocationById, addLocation, editLocation, disableLocation, enableLocation };