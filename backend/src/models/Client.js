const pool = require('../config/database');

const Client = {
  async findAllByUserId(userId) {
    const result = await pool.query(
      `SELECT id, user_id, name, phone, email, date_of_birth, birth_time, birth_place, notes, created_at
       FROM clients
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );
    return result.rows;
  },

  async findByIdAndUserId(id, userId) {
    const result = await pool.query(
      `SELECT id, user_id, name, phone, email, date_of_birth, birth_time, birth_place, notes, created_at
       FROM clients
       WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );
    return result.rows[0] || null;
  },

  async create({ userId, name, phone, email, dateOfBirth, birthTime, birthPlace, notes }) {
    const result = await pool.query(
      `INSERT INTO clients (user_id, name, phone, email, date_of_birth, birth_time, birth_place, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, user_id, name, phone, email, date_of_birth, birth_time, birth_place, notes, created_at`,
      [userId, name, phone || null, email || null, dateOfBirth || null, birthTime || null, birthPlace || null, notes || null]
    );
    return result.rows[0];
  },

  async update(id, userId, { name, phone, email, dateOfBirth, birthTime, birthPlace, notes }) {
    const result = await pool.query(
      `UPDATE clients
       SET name = COALESCE($3, name),
           phone = COALESCE($4, phone),
           email = COALESCE($5, email),
           date_of_birth = COALESCE($6, date_of_birth),
           birth_time = COALESCE($7, birth_time),
           birth_place = COALESCE($8, birth_place),
           notes = COALESCE($9, notes)
       WHERE id = $1 AND user_id = $2
       RETURNING id, user_id, name, phone, email, date_of_birth, birth_time, birth_place, notes, created_at`,
      [id, userId, name, phone, email, dateOfBirth, birthTime, birthPlace, notes]
    );
    return result.rows[0] || null;
  },

  async delete(id, userId) {
    const result = await pool.query(
      'DELETE FROM clients WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, userId]
    );
    return result.rows[0] || null;
  },

  async countByUserId(userId) {
    const result = await pool.query(
      'SELECT COUNT(*)::int AS count FROM clients WHERE user_id = $1',
      [userId]
    );
    return result.rows[0].count;
  },
};

module.exports = Client;
