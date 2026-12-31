const sql = require('../config/postgresDB');

const updateSelf = async (userId, {name, lastname, phone}) => {
    const [updatedUser] = await sql`
        UPDATE users
        SET name = ${name},
            lastname = ${lastname},
            phone = ${phone}
        WHERE id = ${userId}
          AND is_active = true
        RETURNING id, name, lastname, phone, email, role
    `;

    return updatedUser;
}

const updateEmail = async (userId, email) => {
    const [updatedUser] = await sql`
        UPDATE users
        SET email = ${email}
        WHERE id = ${userId}
          AND is_active = true
        RETURNING id, email, role
    `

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

const getEmailById = async (userId) => {
    const [email] = await sql`
        SELECT email
        FROM users
        WHERE id = ${userId}
          AND is_active = true
    `;

    return email;
}


module.exports = { updateSelf, updateEmail, disableSelf, getHashPasswordToCompare, updatePassword, getSelf, getEmailById }