const pool = require('../config/database');

const Consultation = {
  async findAllByUserId(userId) {
    const result = await pool.query(
      `SELECT c.id, c.client_id, c.consultation_type, c.problem_category,
              c.notes, c.payment_status, c.consultation_date,
              cl.name AS client_name
       FROM consultations c
       INNER JOIN clients cl ON cl.id = c.client_id
       WHERE cl.user_id = $1
       ORDER BY c.consultation_date DESC, c.id DESC`,
      [userId]
    );
    return result.rows;
  },

  async findByIdAndUserId(id, userId) {
    const result = await pool.query(
      `SELECT c.id, c.client_id, c.consultation_type, c.problem_category,
              c.notes, c.payment_status, c.consultation_date,
              cl.name AS client_name
       FROM consultations c
       INNER JOIN clients cl ON cl.id = c.client_id
       WHERE c.id = $1 AND cl.user_id = $2`,
      [id, userId]
    );
    return result.rows[0] || null;
  },

  async create({ clientId, consultationType, problemCategory, notes, paymentStatus, consultationDate }) {
    const result = await pool.query(
      `INSERT INTO consultations (client_id, consultation_type, problem_category, notes, payment_status, consultation_date)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, client_id, consultation_type, problem_category, notes, payment_status, consultation_date`,
      [clientId, consultationType, problemCategory || null, notes || null, paymentStatus || 'pending', consultationDate]
    );
    return result.rows[0];
  },

  async countByUserId(userId) {
    const result = await pool.query(
      `SELECT COUNT(*)::int AS count
       FROM consultations c
       INNER JOIN clients cl ON cl.id = c.client_id
       WHERE cl.user_id = $1`,
      [userId]
    );
    return result.rows[0].count;
  },

  async getRecentByUserId(userId, limit = 5) {
    const result = await pool.query(
      `SELECT c.id, c.client_id, c.consultation_type, c.problem_category,
              c.payment_status, c.consultation_date, cl.name AS client_name
       FROM consultations c
       INNER JOIN clients cl ON cl.id = c.client_id
       WHERE cl.user_id = $1
       ORDER BY c.consultation_date DESC, c.id DESC
       LIMIT $2`,
      [userId, limit]
    );
    return result.rows;
  },
};

module.exports = Consultation;
