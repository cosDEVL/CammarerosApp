const sql = require('../config/postgresDB');

const getInviteCode = async () => {
  const [inviteCode] = await sql`
        SELECT * FROM app_settings
    `;

  return inviteCode.value;
}

const createMaitre = async ({ name, lastname, phone, email, passwordHash, tokenHash }) => {
    return await sql.begin(async (tx) => {

        const [invite] = await tx`
            DELETE FROM maitre_invites
            WHERE token_hash = ${tokenHash}
              AND expires_at > NOW()
            RETURNING id
        `;

        if (!invite) return null;

        const [user] = await tx`
            INSERT INTO users (name, lastname, phone, email, password_hash, role)
            VALUES (${name}, ${lastname}, ${phone}, ${email}, ${passwordHash}, 'maitre')
            RETURNING id, name, lastname, phone, email, role
        `;

        return user;

    })
}


const createUser = async ({name, lastname, phone, email, passwordHash}) => {
  const [user] = await sql`
    INSERT INTO USERS (name, lastname, phone, email, password_hash)
    VALUES (${name}, ${lastname}, ${phone}, ${email}, ${passwordHash})
    RETURNING id, name, lastname, phone, email, role
    `;

  return user;
}

const getAuthenticatedUser = async (email) => {
  const [user] = await sql`
    SELECT * FROM users WHERE email = ${email}
    `;
  return user;
}

const getUserIdByEmail = async (email) => {
  const [userId] = await sql`
        SELECT id, is_active
        FROM users
        WHERE email = ${email}
    `;

  return userId;
}



const resetForgottenPassword = async (hashResetToken, newHashPassword) => {
  const txResult = await sql.begin(async (tx) => {
    const [tokenRow] = await tx`
        DELETE FROM reset_tokens
        WHERE token_hash = ${hashResetToken}
          AND expires_at > NOW()
        RETURNING user_id
    `;

    if (!tokenRow) return false;

    const [updatedUser] = await tx`
        UPDATE users
        SET password_hash = ${newHashPassword}
        WHERE id = ${tokenRow.user_id}
          AND is_active = true
        RETURNING id
    `;

    if (!updatedUser) return false;

    await tx`
        DELETE FROM refresh_tokens
        WHERE user_id = ${updatedUser.id}
    `;

    return true;
  })

  return txResult;
}

module.exports = { getInviteCode, createMaitre, createUser, getAuthenticatedUser, getUserIdByEmail, resetForgottenPassword };
