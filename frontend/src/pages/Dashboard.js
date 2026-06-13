import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/Card';
import Table from '../components/Table';
import Loader from '../components/Loader';

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get('/dashboard');
        const result = response.data;
        if (result.success) {
          setData(result.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="page-loader">
        <Loader size="large" />
      </div>
    );
  }

  if (error) {
    return <div className="alert alert--error">{error}</div>;
  }

  const recentConsultations = (data.recent_activity || [])
    .filter((item) => item.type === 'consultation')
    .slice(0, 5);

  const appointmentColumns = [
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

  const consultationColumns = [
    { key: 'client_name', label: 'Client' },
    { key: 'detail', label: 'Type' },
    {
      key: 'date',
      label: 'Date',
      render: (row) => new Date(row.date).toLocaleDateString(),
    },
    {
      key: 'status',
      label: 'Payment',
      render: (row) => (
        <span className={`badge badge--${row.status}`}>{row.status}</span>
      ),
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p>Overview of your astrologer practice</p>
        </div>
      </div>

      <div className="stats-grid">
        <Card
          title="Total Clients"
          value={data.total_clients}
          subtitle="Registered clients"
          icon="👥"
          variant="blue"
        />
        <Card
          title="Total Consultations"
          value={data.total_consultations}
          subtitle="All time consultations"
          icon="🔮"
          variant="purple"
        />
        <Card
          title="Upcoming Appointments"
          value={data.upcoming_appointments?.length || 0}
          subtitle="Scheduled ahead"
          icon="📅"
          variant="green"
        />
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel__header">
            <h3>Upcoming Appointments</h3>
            <Link to="/appointments" className="link">View all</Link>
          </div>
          <Table
            columns={appointmentColumns}
            data={data.upcoming_appointments || []}
            emptyMessage="No upcoming appointments."
          />
        </div>

        <div className="panel">
          <div className="panel__header">
            <h3>Recent Consultations</h3>
            <Link to="/consultations" className="link">View all</Link>
          </div>
          <Table
            columns={consultationColumns}
            data={recentConsultations}
            emptyMessage="No recent consultations."
          />
        </div>
      </div>

      <div className="panel">
        <div className="panel__header">
          <h3>Recent Activity</h3>
        </div>
        <div className="activity-list">
          {(data.recent_activity || []).length === 0 ? (
            <p className="table-empty">No recent activity.</p>
          ) : (
            data.recent_activity.map((item) => (
              <div key={`${item.type}-${item.id}`} className="activity-item">
                <span className="activity-item__icon">
                  {item.type === 'consultation' ? '🔮' : '📅'}
                </span>
                <div className="activity-item__content">
                  <p className="activity-item__title">
                    {item.client_name} — {item.detail || item.type}
                  </p>
                  <p className="activity-item__meta">
                    {new Date(item.date).toLocaleDateString()}
                    {item.time && ` at ${item.time}`}
                  </p>
                </div>
                <span className={`badge badge--${item.status}`}>{item.status}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
