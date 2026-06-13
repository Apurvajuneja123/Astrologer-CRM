import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getClients, deleteClient } from '../../services/clientService';
import Button from '../../components/Button';
import Table from '../../components/Table';
import Loader from '../../components/Loader';

function Clients() {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteModal, setDeleteModal] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const response = await getClients();
      if (response.success) {
        setClients(response.data);
        setFilteredClients(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load clients.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  useEffect(() => {
    const query = search.toLowerCase().trim();
    if (!query) {
      setFilteredClients(clients);
      return;
    }

    setFilteredClients(
      clients.filter(
        (client) =>
          client.name?.toLowerCase().includes(query) ||
          client.email?.toLowerCase().includes(query) ||
          client.phone?.includes(query)
      )
    );
  }, [search, clients]);

  const handleDelete = async () => {
    if (!deleteModal) return;

    setDeleting(true);
    try {
      await deleteClient(deleteModal.id);
      setDeleteModal(null);
      fetchClients();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete client.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' },
    {
      key: 'date_of_birth',
      label: 'Date of Birth',
      render: (row) =>
        row.date_of_birth
          ? new Date(row.date_of_birth).toLocaleDateString()
          : '—',
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="table-actions">
          <Link to={`/clients/${row.id}`} className="link">View</Link>
          <Link to={`/clients/${row.id}/edit`} className="link">Edit</Link>
          <button
            type="button"
            className="link link--danger"
            onClick={() => setDeleteModal(row)}
          >
            Delete
          </button>
        </div>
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
          <h2>Clients</h2>
          <p>Manage your client profiles</p>
        </div>
        <Link to="/clients/add">
          <Button>Add Client</Button>
        </Link>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <div className="panel">
        <div className="panel__toolbar">
          <input
            type="search"
            className="search-input"
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="panel__count">{filteredClients.length} clients</span>
        </div>

        <Table
          columns={columns}
          data={filteredClients}
          emptyMessage="No clients found. Add your first client."
        />
      </div>

      {deleteModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete Client</h3>
            <p>
              Are you sure you want to delete <strong>{deleteModal.name}</strong>?
              This will also remove related consultations and appointments.
            </p>
            <div className="modal__actions">
              <Button variant="outline" onClick={() => setDeleteModal(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDelete} disabled={deleting}>
                {deleting ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Clients;
