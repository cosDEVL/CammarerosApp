const sql = require('../config/postgresDB');

const updateSelf = async (userId, {name, lastname, phone, email}) => {
    const [updatedUser] = await sql`
        UPDATE users
        SET name = ${name},
            lastname = ${lastname},
            phone = ${phone},
            email = ${email}
        WHERE id = ${userId}
          AND is_active = true
        RETURNING id, name, lastname, phone, email, role
    `;

    return updatedUser;
}

const disableSelf = async (userId) => {
    return await sql.begin(async (tx) => {
        const [disabledUser] = await tx`
            UPDATE users
            SET is_active = false
            WHERE id = ${userId}
            RETURNING id, is_active
        `;

        if (!disabledUser) return null;

        await tx`
            DELETE FROM refresh_tokens
            WHERE user_id = ${userId}
        `;

        await tx`
            DELETE FROM reset_tokens
            WHERE user_id = ${userId}
        `;

        return disabledUser;
    })

}

const getHashPasswordToCompare = async (userId) => {
    const [hashPassword] = await sql`
        SELECT password_hash, is_active FROM users WHERE id = ${userId};
    `;

    return hashPassword
}

const updatePassword = async (userId, newPasswordHash) => {
    await sql.begin(async (tx) => {
        await tx`
            UPDATE users 
            SET password_hash = ${newPasswordHash}
            WHERE id = ${userId}
        `;

        await tx`
            DELETE FROM refresh_tokens
            WHERE user_id = ${userId}
        `;

        await tx`
            DELETE FROM reset_tokens 
            WHERE user_id = ${userId}
        `;
    })
}

const getSelf = async (userId) => {
    const [user] = await sql`
        SELECT id, name, lastname, phone, email, role
        FROM users
        WHERE id = ${userId}
          AND is_active = true
    `;

    return user;
}


module.exports = { updateSelf, disableSelf, getHashPasswordToCompare, updatePassword, getSelf }