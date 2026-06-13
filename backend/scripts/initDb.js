/**
 * Initializes database tables without requiring psql CLI.
 * Run: npm run db:init
 */
require('dotenv').config();
const { Pool } = require('pg');

const adminPool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: 'postgres',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
});

const DB_NAME = process.env.DB_NAME || 'humara_pandit';

async function initDatabase() {
  try {
    const dbCheck = await adminPool.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [DB_NAME]
    );

    if (dbCheck.rowCount === 0) {
      await adminPool.query(`CREATE DATABASE ${DB_NAME}`);
      console.log(`Database "${DB_NAME}" created.`);
    } else {
      console.log(`Database "${DB_NAME}" already exists.`);
    }

    await adminPool.end();

    const pool = new Pool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: DB_NAME,
      port: parseInt(process.env.DB_PORT, 10) || 5432,
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'astrologer',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS clients (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        email VARCHAR(255),
        date_of_birth DATE,
        birth_time TIME,
        birth_place VARCHAR(255),
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS consultations (
        id SERIAL PRIMARY KEY,
        client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
        consultation_type VARCHAR(100) NOT NULL,
        problem_category VARCHAR(100),
        notes TEXT,
        payment_status VARCHAR(50) NOT NULL DEFAULT 'pending',
        consultation_date DATE NOT NULL
      );

      CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
        appointment_date DATE NOT NULL,
        appointment_time TIME NOT NULL,
        status VARCHAR(50) NOT NULL DEFAULT 'scheduled'
      );
    `);

    console.log('Tables created successfully.');
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Database initialization failed:', error.message || error);
    if (error.code === 'ECONNREFUSED') {
      console.error('Hint: Ensure PostgreSQL is running and .env credentials are correct.');
    }
    process.exit(1);
  }
}

initDatabase();
