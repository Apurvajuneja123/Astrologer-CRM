import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsultations } from '../../services/consultationService';
import Button from '../../components/Button';
import Table from '../../components/Table';
import Loader from '../../components/Loader';

function Consultations() {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        const response = await getConsultations();
        if (response.success) {
          setConsultations(response.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load consultations.');
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, []);

  const columns = [
    { key: 'client_name', label: 'Client' },
    { key: 'consultation_type', label: 'Type' },
    { key: 'problem_category', label: 'Category' },
    {
      key: 'consultation_date',
      label: 'Date',
      render: (row) => new Date(row.consultation_date).toLocaleDateString(),
    },
    {
      key: 'payment_status',
      label: 'Payment',
      render: (row) => (
        <span className={`badge badge--${row.payment_status}`}>{row.payment_status}</span>
      ),
    },
    {
      key: 'notes',
      label: 'Notes',
      render: (row) => (row.notes ? row.notes.slice(0, 50) + (row.notes.length > 50 ? '...' : '') : '—'),
    },
  ];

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
          <h2>Consultations</h2>
          <p>Track all client consultations</p>
        </div>
        <Link to="/consultations/add">
          <Button>Add Consultation</Button>
        </Link>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <div className="panel">
        <Table
          columns={columns}
          data={consultations}
          emptyMessage="No consultations yet. Add your first consultation."
        />
      </div>
    </div>
  );
}

export default Consultations;
