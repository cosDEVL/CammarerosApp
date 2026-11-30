const sql = require('../config/postgresDB');

const getAllMembers = async () => {
    return await sql`
        SELECT id, name, lastname, phone, email, role, is_active
        FROM users 
        ORDER BY name, lastname
    `;
}

const getMemberById = async (memberId) => {
    const [member] = await sql`
        SELECT id, name, lastname, phone, email, role, is_active
        FROM users 
        WHERE id = ${memberId}
    `;

    return member
}

const disableMember = async (memberId) => {
    return await sql.begin(async (tx) => {
        const [member] = await tx`
            UPDATE users
            SET is_active = false
            WHERE id = ${memberId}
              AND is_active = true
            RETURNING id, name, lastname, phone, email, role, is_active
        `;

        if (!member) return null;

        await tx`DELETE FROM refresh_tokens WHERE user_id = ${member.id}`;
        await tx`DELETE FROM reset_tokens WHERE user_id = ${member.id}`;

        return member
    })
}

const enableMember = async (memberId) => {
    const [member] = await sql`
        UPDATE users
        SET is_active = true
        WHERE id = ${memberId}
          AND is_active = false
        RETURNING id, name, lastname, phone, email, role, is_active
    `;
    return member
}

module.exports = { getAllMembers, getMemberById, disableMember, enableMember }