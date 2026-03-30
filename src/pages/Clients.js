import { useEffect } from 'react';
import { useBookingStore } from '../store/bookingStore';
import { clientsApi } from '../services/api';
import { logError, logEvent } from '../utils/logger';
import Loader from '../components/common/Loader';

export default function Clients() {
  const users = useBookingStore((state) => state.users);
  const usersLoading = useBookingStore((state) => state.usersLoading);
  const setUsers = useBookingStore((state) => state.setUsers);
  const setUsersLoading = useBookingStore((state) => state.setUsersLoading);
  const setUsersPagination = useBookingStore((state) => state.setUsersPagination);
  const openUserDrawer = useBookingStore((state) => state.openUserDrawer);
  const setUserDrawerMode = useBookingStore((state) => state.setUserDrawerMode);

  useEffect(() => {
    loadClients();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadClients = async () => {
    setUsersLoading(true);
    try {
      const token = localStorage.getItem('booking_token');
      if (!token) {
        logError('NO_TOKEN', new Error('Token not found'));
        return;
      }

      // Format date range for the API
      const startDate = '2025-03-02';
      const endDate = '2026-04-08';
      const daterange = `${startDate} / ${endDate}`;

      const response = await clientsApi.getUsers({
        pagination: 1,
        daterange,
      });

      const userList = response?.data?.data?.list?.users || [];
      const pagination = response?.data?.data?.list?.pagination;

      setUsers(userList);
      setUsersPagination(pagination);
      logEvent('CLIENTS_LOADED', { count: userList.length });
    } catch (error) {
      logError('CLIENTS_LOAD_FAILED', error);
    } finally {
      setUsersLoading(false);
    }
  };

  const handleUserClick = (user) => {
    openUserDrawer(user.id, 'view');
  };

  const openCreateUser = () => {
    setUserDrawerMode('create');
    openUserDrawer(null, 'create');
  };

  if (usersLoading) {
    return <Loader />;
  }

  return (
    <div className="clients-container">
      <div className="clients-header">
        <h2>Clients</h2>
        <div className="header-actions">
          <p className="text-muted">Total: {users.length} clients</p>
          <button className="primary-btn" onClick={openCreateUser}>
            Add New Client
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="clients-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Created Date</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id} onClick={() => handleUserClick(user)} className="clickable-row">
                  <td>{user.name || user.lastname || 'N/A'}</td>
                  <td>{user.email || '-'}</td>
                  <td>{user.contact_number || '-'}</td>
                  <td>
                    <span className={`status-badge ${user.status === 1 ? 'active' : 'inactive'}`}>
                      {user.status === 1 ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{user.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}</td>
                  <td>{user.updated_at ? new Date(user.updated_at).toLocaleDateString() : '-'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">No clients found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
