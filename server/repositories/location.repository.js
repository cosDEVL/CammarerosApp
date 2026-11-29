const sql = require('../config/postgresDB');

const getLocations = async ({ onlyActive = true } = {}) => {

    const locations = await sql`
        SELECT * FROM locations
        ${ onlyActive ? sql`WHERE is_active = true` : sql`` }
        ORDER BY name ASC
    `;
    return locations;
}

const getLocationById = async (locationId, { onlyActive = true } = {}) => {
    const [location] = await sql`
        SELECT * FROM locations
        WHERE id = ${locationId}
        ${ onlyActive ? sql`AND is_active = true` : sql`` }
    `;
    return location;
}

const addNewLocation = async ({ name, address, municipality }) => {
    const [location] = await sql`
        INSERT INTO locations (name, address, municipality)
        VALUES ( ${name}, ${address}, ${municipality} )
        RETURNING id, name, address, municipality, created_at, is_active
    `;

    return location;
}

const editLocation = async ({ name, address, municipality }, locationId) => {
    const [location] = await sql`
        UPDATE locations
        SET name = ${name},
            address = ${address},
            municipality = ${municipality},
            updated_at = NOW()
        WHERE id = ${locationId}
          AND is_active = true
        RETURNING id, name, address, municipality, updated_at, is_active
    `;

    return location;
}

const disableLocation = async (locationId) => {
    const [location] = await sql`
        UPDATE locations
        SET is_active = false,
            updated_at = NOW()
        WHERE id = ${locationId}
          AND is_active = true
        RETURNING id, name, address, municipality, updated_at, is_active
    `;

    return location;
}

const enableLocation = async (locationId) => {
    const [location] = await sql`
        UPDATE locations
        SET is_active = true,
            updated_at = NOW()
        WHERE id = ${locationId}
          AND is_active = false
        RETURNING id, name, address, municipality, updated_at, is_active
    `;

    return location;
}

module.exports = { getLocations, getLocationById, addNewLocation, editLocation, disableLocation, enableLocation }