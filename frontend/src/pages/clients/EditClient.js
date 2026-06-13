import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getClients, updateClient } from '../../services/clientService';
import Button from '../../components/Button';
import Loader from '../../components/Loader';

function EditClient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await getClients();
        if (response.success) {
          const client = response.data.find((c) => c.id === parseInt(id, 10));
          if (client) {
            setForm({
              name: client.name || '',
              phone: client.phone || '',
              email: client.email || '',
              date_of_birth: client.date_of_birth?.split('T')[0] || '',
              birth_time: client.birth_time?.slice(0, 5) || '',
              birth_place: client.birth_place || '',
              notes: client.notes || '',
            });
          } else {
            setError('Client not found.');
          }
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load client.');
      } finally {
        setLoading(false);
      }
    };

    fetchClient();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const response = await updateClient(id, form);
      if (response.success) {
        navigate(`/clients/${id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update client.');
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

  if (!form) {
    return <div className="alert alert--error">{error || 'Client not found.'}</div>;
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Edit Client</h2>
          <p>Update client information</p>
        </div>
        <Link to={`/clients/${id}`}>
          <Button variant="outline">Back to Details</Button>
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
            <Button type="submit" disabled={saving}>
              {saving ? 'Updating...' : 'Update Client'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditClient;
