const sql = require('../config/postgresDB');


const insertHashMaitreToken = async (tokenHash) => {

    await sql`
        INSERT INTO maitre_invites (token_hash, expires_at)
        VALUES (${tokenHash}, NOW() + INTERVAL '30 minutes')
    `;
}

const checkHashMaitreTokenStatus = async (tokenHash) => {

  const [token] = await sql`
    SELECT 1
    FROM maitre_invites
    WHERE token_hash = ${tokenHash}
      AND expires_at > NOW()
  `;

  return Boolean(token);
}

const insertHashToken = async (user_id, hashToken) => {

  await sql`
        INSERT INTO refresh_tokens (token_hash, user_id, expires_at)
        VALUES (${hashToken}, ${user_id}, NOW() + INTERVAL '30 days');
    `;
};

const rotateHashToken = async (oldRefreshToken, newRefreshToken) => {

  await sql`
        UPDATE refresh_tokens
        SET token_hash = ${newRefreshToken},
            expires_at = NOW() + INTERVAL '30 days'
        WHERE token_hash = ${oldRefreshToken}
    `;

}

const findValidRefreshToken = async (tokenHash) => {

  const [session] = await sql`
        SELECT rt.token_hash, u.id as user_id, u.role
        FROM refresh_tokens rt JOIN users u ON rt.user_id = u.id
        WHERE rt.token_hash = ${tokenHash}
        AND rt.expires_at > NOW()
        AND u.is_active = true
    `;


  return session;
};

const deleteRefreshHashToken = async (tokenHash) => {
  await sql`
        DELETE FROM refresh_tokens
        WHERE token_hash = ${tokenHash}
    `;
};

const addHashResetToken = async (userId, hashResetToken) => {
  await sql`
        INSERT INTO reset_tokens (user_id, token_hash, expires_at)
        VALUES (${userId}, ${hashResetToken}, NOW() + INTERVAL '10 minutes')      
        ON CONFLICT (user_id)
        DO UPDATE SET
           token_hash = EXCLUDED.token_hash,
           expires_at = EXCLUDED.expires_at
    `;
}



module.exports = { insertHashMaitreToken, checkHashMaitreTokenStatus, insertHashToken, findValidRefreshToken, deleteRefreshHashToken, rotateHashToken, addHashResetToken };
