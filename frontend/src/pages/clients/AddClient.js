import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createClient } from '../../services/clientService';
import Button from '../../components/Button';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  date_of_birth: '',
  birth_time: '',
  birth_place: '',
  notes: '',
};

function AddClient() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await createClient(form);
      if (response.success) {
        navigate('/clients');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create client.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Add Client</h2>
          <p>Create a new client profile</p>
        </div>
        <Link to="/clients">
          <Button variant="outline">Back to Clients</Button>
        </Link>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <div className="panel panel--form">
        <form className="form form--grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" value={form.phone} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="date_of_birth">Date of Birth</label>
            <input
              id="date_of_birth"
              name="date_of_birth"
              type="date"
              value={form.date_of_birth}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="birth_time">Birth Time</label>
            <input
              id="birth_time"
              name="birth_time"
              type="time"
              value={form.birth_time}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="birth_place">Birth Place</label>
            <input id="birth_place" name="birth_place" value={form.birth_place} onChange={handleChange} />
          </div>

          <div className="form-group form-group--full">
            <label htmlFor="notes">Notes</label>
            <textarea id="notes" name="notes" rows="4" value={form.notes} onChange={handleChange} />
          </div>

          <div className="form-actions form-group--full">
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save Client'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddClient;
