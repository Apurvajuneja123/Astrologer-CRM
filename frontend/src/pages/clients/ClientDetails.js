import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getClients } from '../../services/clientService';
import Button from '../../components/Button';
import Loader from '../../components/Loader';

function ClientDetails() {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await getClients();
        if (response.success) {
          const found = response.data.find((c) => c.id === parseInt(id, 10));
          if (found) {
            setClient(found);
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

  if (loading) {
    return (
      <div className="page-loader">
        <Loader size="large" />
      </div>
    );
  }

  if (error || !client) {
    return (
      <div className="page">
        <div className="alert alert--error">{error || 'Client not found.'}</div>
        <Link to="/clients">
          <Button variant="outline">Back to Clients</Button>
        </Link>
      </div>
    );
  }

  const details = [
    { label: 'Phone', value: client.phone || '—' },
    { label: 'Email', value: client.email || '—' },
    {
      label: 'Date of Birth',
      value: client.date_of_birth
        ? new Date(client.date_of_birth).toLocaleDateString()
        : '—',
    },
    { label: 'Birth Time', value: client.birth_time || '—' },
    { label: 'Birth Place', value: client.birth_place || '—' },
    { label: 'Notes', value: client.notes || '—' },
    {
      label: 'Added On',
      value: new Date(client.created_at).toLocaleDateString(),
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>{client.name}</h2>
          <p>Client profile details</p>
        </div>
        <div className="page-header__actions">
          <Link to="/clients">
            <Button variant="outline">Back</Button>
          </Link>
          <Link to={`/clients/${id}/edit`}>
            <Button>Edit Client</Button>
          </Link>
        </div>
      </div>

      <div className="panel">
        <div className="details-grid">
          {details.map((item) => (
            <div key={item.label} className="detail-item">
              <span className="detail-item__label">{item.label}</span>
              <span className="detail-item__value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ClientDetails;
