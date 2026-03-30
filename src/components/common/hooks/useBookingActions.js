import dayjs from 'dayjs';
import { bookingApi } from '../../../services/api';
import { useBookingStore } from '../../../store/bookingStore';
import { logError, logEvent } from '../../../utils/logger';

export const useBookingActions = () => {
  const {
    setLoading,
    setSaving,
    setError,
    clearError,
    setBookings,
    addBookingLocal,
    updateBookingLocal,
    removeBookingLocal,
    closeDrawer,
    setInitialized,
  } = useBookingStore();

  const ensureAuthenticated = async () => {
    const token = localStorage.getItem('booking_token');
    if (token) {
      console.log('✓ Using existing token from localStorage');
      return token;
    }

    // Login with default credentials
    try {
      console.log('🔐 Attempting login with stored credentials...');
      const response = await bookingApi.login({
        email: 'react@hipster-inc.com',
        password: 'React@123',
        key_pass: '07ba959153fe7eec778361bf42079439',
      });
      
      console.log('📦 Login response:', response?.data);
      
      // Extract token from nested response: data.data.data.token.token
      const newToken = response?.data?.data?.data?.token?.token
        || response?.data?.data?.token?.token
        || response?.data?.token?.token
        || response?.data?.token
        || response?.data?.data?.token;
      
      if (newToken) {
        localStorage.setItem('booking_token', newToken);
        console.log('✓ Token stored successfully:', newToken.substring(0, 50) + '...');
        logEvent('LOGIN_SUCCESS', { hasToken: true });
        return newToken;
      } else {
        console.error('❌ No token found in response:', response?.data);
        throw new Error('Token not found in login response');
      }
    } catch (error) {
      console.error('❌ Login failed:', error.message);
      console.error('Full error:', error);
      logError('LOGIN_FAILED', error);
      setError('Failed to authenticate. Please refresh and try again.');
      throw error;
    }
  };

  const loadBookings = async () => {
    setLoading(true);
    clearError();

    try {
      await ensureAuthenticated();
      const response = await bookingApi.getBookings();
      const list = response?.data?.data || response?.data || [];
      if (Array.isArray(list) && list.length) {
        setBookings(list);
      }
      logEvent('BOOKINGS_LOADED', { count: Array.isArray(list) ? list.length : 0 });
    } catch (error) {
      logError('BOOKINGS_LOAD_FAILED', error);
      setError('Unable to load bookings. Showing local data.');
    } finally {
      setLoading(false);
      setInitialized(true);
    }
  };

  const createBooking = async (payload) => {
    setSaving(true);
    clearError();

    const optimisticId = 'tmp-' + Date.now();
    const optimisticBooking = {
      id: optimisticId,
      clientName: payload.clientName,
      clientId: payload.clientId || 'NA',
      phone: payload.phone || '',
      therapistId: Number(payload.therapistId),
      therapistName: payload.therapistName,
      status: payload.status || 'confirmed',
      service: payload.service,
      duration: Number(payload.duration),
      startAt: payload.startAt,
      endAt: dayjs(payload.startAt).add(Number(payload.duration), 'minute').toISOString(),
      room: payload.room,
      requestedTherapist: Boolean(payload.requestedTherapist),
      requestedRoom: Boolean(payload.requestedRoom),
      notes: payload.notes || '',
      source: payload.source || 'Website',
      requests: payload.requests || '',
      membership: Boolean(payload.membership),
    };
    addBookingLocal(optimisticBooking);

    try {
      await ensureAuthenticated();
      const response = await bookingApi.createBooking(payload);
      const created = response?.data?.data || response?.data;
      if (created?.id) {
        removeBookingLocal(optimisticId);
        addBookingLocal(created);
      }
      logEvent('BOOKING_CREATED', { bookingId: created?.id || optimisticId });
      closeDrawer();
    } catch (error) {
      removeBookingLocal(optimisticId);
      logError('BOOKING_CREATE_FAILED', error, payload);
      setError('Unable to create booking');
    } finally {
      setSaving(false);
    }
  };

  const updateBooking = async (bookingId, payload) => {
    setSaving(true);
     clearError();

    const previous = useBookingStore.getState().bookings.find((item) => item.id === bookingId);
    updateBookingLocal(bookingId, {
      ...payload,
      endAt: dayjs(payload.startAt).add(Number(payload.duration), 'minute').toISOString(),
    });

    try {
      await ensureAuthenticated();
      await bookingApi.updateBooking(bookingId, payload);
      logEvent('BOOKING_UPDATED', { bookingId });
      closeDrawer();
    } catch (error) {
      if (previous) {
        updateBookingLocal(bookingId, previous);
      }
      logError('BOOKING_UPDATE_FAILED', error, { bookingId, payload });
      setError('Unable to update booking');
    } finally {
      setSaving(false);
      }
  };

  const cancelBooking = async (bookingId) => {
    setSaving(true);
    clearError();
    const previous = useBookingStore.getState().bookings.find((item) => item.id === bookingId);

    updateBookingLocal(bookingId, { status: 'cancelled' });

    try {
      await ensureAuthenticated();
      await bookingApi.cancelBooking({ id: bookingId });
      logEvent('BOOKING_CANCELLED', { bookingId });
    } catch (error) {
      if (previous) {
        updateBookingLocal(bookingId, previous);
      }
      logError('BOOKING_CANCEL_FAILED', error, { bookingId });
      setError('Unable to cancel booking');
    } finally {
         setSaving(false);
    }
  };

  const deleteBooking = async (bookingId) => {
    setSaving(true);
    clearError();
    const previous = useBookingStore.getState().bookings.find((item) => item.id === bookingId);

    removeBookingLocal(bookingId);

    try {
      await ensureAuthenticated();
      await bookingApi.deleteBooking(bookingId);
      logEvent('BOOKING_DELETED', { bookingId });
      closeDrawer();
    } catch (error) {
      if (previous) {
        addBookingLocal(previous);
      }
      logError('BOOKING_DELETE_FAILED', error, { bookingId });
      setError('Unable to delete booking');
    } finally {
      setSaving(false);
    }
  };

  const moveBooking = async (booking, therapistId, nextStartAt) => {
    const therapist = useBookingStore.getState().therapists.find((item) => item.id === therapistId);

    const payload = {
      ...booking,
      therapistId,
      therapistName: therapist?.name || booking.therapistName,
      startAt: nextStartAt,
      duration: booking.duration,
    };

    await updateBooking(booking.id, payload);
     };

  return {
    loadBookings,
    createBooking,
    updateBooking,
    cancelBooking,
    deleteBooking,
    moveBooking,
  };
};