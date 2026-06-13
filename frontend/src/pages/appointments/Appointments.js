import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAppointments } from '../../services/appointmentService';
import Button from '../../components/Button';
import Table from '../../components/Table';
import Loader from '../../components/Loader';

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await getAppointments();
        if (response.success) {
          setAppointments(response.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load appointments.');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const columns = [
    { key: 'client_name', label: 'Client' },
    {
      key: 'appointment_date',
      label: 'Date',
      render: (row) => new Date(row.appointment_date).toLocaleDateString(),
    },
    { key: 'appointment_time', label: 'Time' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <span className={`badge badge--${row.status}`}>{row.status}</span>
      ),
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
          <h2>Appointments</h2>
          <p>Manage scheduled client appointments</p>
        </div>
        <Link to="/appointments/add">
          <Button>Add Appointment</Button>
        </Link>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <div className="panel">
        <Table
          columns={columns}
          data={appointments}
          emptyMessage="No appointments scheduled yet."
        />
      </div>
    </div>
  );
}

export default Appointments;
