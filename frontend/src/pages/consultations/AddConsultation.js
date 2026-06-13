import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getClients } from '../../services/clientService';
import { createConsultation } from '../../services/consultationService';
import Button from '../../components/Button';
import Loader from '../../components/Loader';

const CONSULTATION_TYPES = [
  'Birth Chart Analysis',
  'Career Prediction',
  'Marriage Consultation',
  'Health Consultation',
];

const PAYMENT_STATUSES = ['pending', 'paid', 'partial'];

function AddConsultation() {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    client_id: '',
    consultation_type: '',
    problem_category: '',
    notes: '',
    payment_status: 'pending',
    consultation_date: '',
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
      const response = await createConsultation({
        ...form,
        client_id: parseInt(form.client_id, 10),
      });
      if (response.success) {
        navigate('/consultations');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create consultation.');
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
          <h2>Add Consultation</h2>
          <p>Record a new client consultation</p>
        </div>
        <Link to="/consultations">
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
            <label htmlFor="consultation_type">Consultation Type *</label>
            <select
              id="consultation_type"
              name="consultation_type"
              value={form.consultation_type}
              onChange={handleChange}
              required
            >
              <option value="">Select type</option>
              {CONSULTATION_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="problem_category">Problem Category</label>
            <input
              id="problem_category"
              name="problem_category"
              value={form.problem_category}
              onChange={handleChange}
              placeholder="e.g. Career, Marriage, Health"
            />
          </div>

          <div className="form-group">
            <label htmlFor="consultation_date">Consultation Date *</label>
            <input
              id="consultation_date"
              name="consultation_date"
              type="date"
              value={form.consultation_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="payment_status">Payment Status</label>
            <select
              id="payment_status"
              name="payment_status"
              value={form.payment_status}
              onChange={handleChange}
            >
              {PAYMENT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group form-group--full">
            <label htmlFor="notes">Notes</label>
            <textarea id="notes" name="notes" rows="4" value={form.notes} onChange={handleChange} />
          </div>

          <div className="form-actions form-group--full">
            <Button type="submit" disabled={saving || clients.length === 0}>
              {saving ? 'Saving...' : 'Save Consultation'}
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

export default AddConsultation;
