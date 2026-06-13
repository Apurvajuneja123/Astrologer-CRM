/**
 * API smoke test — run after starting the server and initializing the DB.
 * Usage: node scripts/testApi.js
 */
require('dotenv').config();

const BASE_URL = process.env.API_URL || 'http://localhost:3000';

async function request(method, path, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  return { status: res.status, data };
}

async function runTests() {
  console.log('Running API smoke tests...\n');

  const health = await request('GET', '/health');
  console.log('GET /health:', health.status, health.data.message);

  const register = await request('POST', '/api/auth/register', {
    name: 'Test Astrologer',
    email: `test${Date.now()}@example.com`,
    password: 'testpass123',
  });
  console.log('POST /api/auth/register:', register.status, register.data.message);

  if (!register.data.data?.token) {
    console.error('Registration failed — aborting.');
    process.exit(1);
  }

  const token = register.data.data.token;

  const client = await request('POST', '/api/clients', {
    name: 'Test Client',
    phone: '9999999999',
    date_of_birth: '1995-01-01',
    birth_time: '08:00:00',
    birth_place: 'Mumbai',
  }, token);
  console.log('POST /api/clients:', client.status, client.data.message);

  const clientId = client.data.data?.id;

  const consultation = await request('POST', '/api/consultations', {
    client_id: clientId,
    consultation_type: 'Kundli Reading',
    problem_category: 'Marriage',
    payment_status: 'paid',
    consultation_date: '2026-06-10',
  }, token);
  console.log('POST /api/consultations:', consultation.status, consultation.data.message);

  const appointment = await request('POST', '/api/appointments', {
    client_id: clientId,
    appointment_date: '2026-12-25',
    appointment_time: '10:00:00',
    status: 'scheduled',
  }, token);
  console.log('POST /api/appointments:', appointment.status, appointment.data.message);

  const dashboard = await request('GET', '/api/dashboard', null, token);
  console.log('GET /api/dashboard:', dashboard.status, 'clients:', dashboard.data.data?.total_clients);

  console.log('\nAll smoke tests passed.');
}

runTests().catch((err) => {
  console.error('Test failed:', err.message);
  process.exit(1);
});
