const AppError = require('../utils/appError');
const  locationRepo = require('../repositories/location.repository');

const CAN_SEE_INACTIVE = ['admin', 'maitre'];

const getLocations = async (userRole) => {
    const onlyActive = !CAN_SEE_INACTIVE.includes(userRole);
    return await locationRepo.getLocations({ onlyActive });
}

const getLocationById = async (locationId, userRole) => {
    const onlyActive = !CAN_SEE_INACTIVE.includes(userRole);
    const location = await locationRepo.getLocationById(locationId, { onlyActive });

    if (!location) throw new AppError(404, `Location not found`);
    return location;
}

const addNewLocation = async (formData) => {
    const location = await locationRepo.addNewLocation(formData);
    if (!location) throw new AppError(400, `Failed to add the location`);
    return location;
}

const editLocation = async (formData, locationId) => {
    const location = await locationRepo.editLocation(formData, locationId);
    if (!location) throw new AppError(404, `Failed to edit the location`);
    return location;
}

const disableLocation = async (locationId) => {
    const location = await locationRepo.disableLocation(locationId);
    if (!location) throw new AppError(404, `Failed to disable the location`);
    return location;
}

const enableLocation = async (locationId) => {
    const location = await locationRepo.enableLocation(locationId);
    if (!location) throw new AppError(404, `Failed to enable the location`);
    return location;
}

module.exports = { getLocations, getLocationById, addNewLocation, editLocation, disableLocation, enableLocation }