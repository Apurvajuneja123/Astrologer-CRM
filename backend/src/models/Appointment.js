const pool = require('../config/database');

const Appointment = {
  async findAllByUserId(userId) {
    const result = await pool.query(
      `SELECT a.id, a.client_id, a.appointment_date, a.appointment_time, a.status,
              cl.name AS client_name
       FROM appointments a
       INNER JOIN clients cl ON cl.id = a.client_id
       WHERE cl.user_id = $1
       ORDER BY a.appointment_date ASC, a.appointment_time ASC`,
      [userId]
    );
    return result.rows;
  },

  async findByIdAndUserId(id, userId) {
    const result = await pool.query(
      `SELECT a.id, a.client_id, a.appointment_date, a.appointment_time, a.status,
              cl.name AS client_name
       FROM appointments a
       INNER JOIN clients cl ON cl.id = a.client_id
       WHERE a.id = $1 AND cl.user_id = $2`,
      [id, userId]
    );
    return result.rows[0] || null;
  },

  async create({ clientId, appointmentDate, appointmentTime, status }) {
    const result = await pool.query(
      `INSERT INTO appointments (client_id, appointment_date, appointment_time, status)
       VALUES ($1, $2, $3, $4)
       RETURNING id, client_id, appointment_date, appointment_time, status`,
      [clientId, appointmentDate, appointmentTime, status || 'scheduled']
    );
    return result.rows[0];
  },

  async getUpcomingByUserId(userId, limit = 5) {
    const result = await pool.query(
      `SELECT a.id, a.client_id, a.appointment_date, a.appointment_time, a.status,
              cl.name AS client_name
       FROM appointments a
       INNER JOIN clients cl ON cl.id = a.client_id
       WHERE cl.user_id = $1
         AND (
           a.appointment_date > CURRENT_DATE
           OR (a.appointment_date = CURRENT_DATE AND a.appointment_time >= CURRENT_TIME)
         )
         AND a.status IN ('scheduled', 'confirmed')
       ORDER BY a.appointment_date ASC, a.appointment_time ASC
       LIMIT $2`,
      [userId, limit]
    );
    return result.rows;
  },

  async getRecentByUserId(userId, limit = 5) {
    const result = await pool.query(
      `SELECT a.id, a.client_id, a.appointment_date, a.appointment_time, a.status,
              cl.name AS client_name
       FROM appointments a
       INNER JOIN clients cl ON cl.id = a.client_id
       WHERE cl.user_id = $1
       ORDER BY a.appointment_date DESC, a.appointment_time DESC
       LIMIT $2`,
      [userId, limit]
    );
    return result.rows;
  },
};

module.exports = Appointment;
