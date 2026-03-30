import { clientsApi } from '../../services/api';
import { useBookingStore } from '../../store/bookingStore';
import { logError, logEvent } from '../../utils/logger';

export const useClientActions = () => {
  const {
    setSaving,
    setError,
    clearError,
    users,
    setUsers,
    closeUserDrawer,
  } = useBookingStore();

  const createUser = async (payload) => {
    setSaving(true);
    clearError();

    try {
      const token = localStorage.getItem('booking_token');
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await clientsApi.createUser(payload);
      const createdUser = response?.data?.data;

      if (createdUser) {
        // Add new user to the list
        setUsers([...users, createdUser]);
        logEvent('USER_CREATED', { userId: createdUser.id });
        closeUserDrawer();
      }
    } catch (error) {
      logError('USER_CREATE_FAILED', error, payload);
      setError('Unable to create user: ' + (error.response?.data?.message || error.message));
    } finally {
      setSaving(false);
    }
  };

  const updateUser = async (userId, payload) => {
    setSaving(true);
    clearError();

    try {
      const token = localStorage.getItem('booking_token');
      if (!token) {
        throw new Error('Authentication required');
      }

      // TODO: Implement update API call once backend endpoint is provided
      // const response = await clientsApi.updateUser(userId, payload);
      
      logEvent('USER_UPDATED', { userId });
      closeUserDrawer();
    } catch (error) {
      logError('USER_UPDATE_FAILED', error, payload);
      setError('Unable to update user');
    } finally {
      setSaving(false);
    }
  };

  const deleteUser = async (userId) => {
    setSaving(true);
    clearError();

    try {
      const token = localStorage.getItem('booking_token');
      if (!token) {
        throw new Error('Authentication required');
      }

      // TODO: Implement delete API call once backend endpoint is provided
      // await clientsApi.deleteUser(userId);
      
      // Remove user from list
      setUsers(users.filter((u) => u.id !== userId));
      logEvent('USER_DELETED', { userId });
      closeUserDrawer();
    } catch (error) {
      logError('USER_DELETE_FAILED', error);
      setError('Unable to delete user');
    } finally {
      setSaving(false);
    }
  };

  return {
    createUser,
    updateUser,
    deleteUser,
  };
};
