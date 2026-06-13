import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getClients } from '../../services/clientService';
import { createAppointment } from '../../services/appointmentService';
import Button from '../../components/Button';
import Loader from '../../components/Loader';

const APPOINTMENT_STATUSES = ['scheduled', 'completed', 'cancelled'];

function AddAppointment() {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    client_id: '',
    appointment_date: '',
    appointment_time: '',
    status: 'scheduled',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await getClients();
        if (response.success) {
          setClients(response.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load clients.');
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const response = await createAppointment({
        ...form,
        client_id: parseInt(form.client_id, 10),
      });
      if (response.success) {
        navigate('/appointments');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create appointment.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-loader">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Add Appointment</h2>
          <p>Schedule a new client appointment</p>
        </div>
        <Link to="/appointments">
          <Button variant="outline">Back</Button>
        </Link>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <div className="panel panel--form">
        <form className="form form--grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="client_id">Client *</label>
            <select
              id="client_id"
              name="client_id"
              value={form.client_id}
              onChange={handleChange}
              required
            >
              <option value="">Select a client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="appointment_date">Date *</label>
            <input
              id="appointment_date"
              name="appointment_date"
              type="date"
              value={form.appointment_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="appointment_time">Time *</label>
            <input
              id="appointment_time"
              name="appointment_time"
              type="time"
              value={form.appointment_time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              {APPOINTMENT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions form-group--full">
            <Button type="submit" disabled={saving || clients.length === 0}>
              {saving ? 'Saving...' : 'Save Appointment'}
            </Button>
          </div>

          {clients.length === 0 && (
            <p className="form-hint form-group--full">
              No clients available. <Link to="/clients/add">Add a client first</Link>.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default AddAppointment;
