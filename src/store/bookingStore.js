import { create } from 'zustand';
import dayjs from 'dayjs';
import { seedBookings, therapistsSeed } from '../utils/mockData';

const initialFilters = {
  search: '',
  genders: [],
  therapistIds: [],
  statuses: ['confirmed', 'checkin', 'completed', 'holding'],
};

const sortBookings = (bookings = []) => {
  if (!Array.isArray(bookings)) return [];
  return [...bookings].sort((a, b) => dayjs(a?.startAt).valueOf() - dayjs(b?.startAt).valueOf());
};

export const useBookingStore = create((set, get) => ({
  therapists: therapistsSeed || [],
  bookings: seedBookings() || [],
  loading: false,
  saving: false,
  error: '',
  selectedBookingId: null,
  drawerMode: 'view',
  filters: initialFilters,
  currentDate: dayjs().format('YYYY-MM-DD'),
  currentTab: 'Home',
  initialized: false,
  
  // Clients/Users state
  users: [],
  usersLoading: false,
  usersPagination: null,
  selectedUserId: null,
  userDrawerMode: 'view',

  setLoading: (loading) => set({ loading }),
  setSaving: (saving) => set({ saving }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: '' }),
  setCurrentTab: (tab) => set({ currentTab: tab }),
  setInitialized: (initialized) => set({ initialized }),
  setUsers: (users) => set({ users: users || [] }),
  setUsersLoading: (loading) => set({ usersLoading: loading }),
  setUsersPagination: (pagination) => set({ usersPagination: pagination }),
  openUserDrawer: (userId, mode = 'view') => set({ selectedUserId: userId, userDrawerMode: mode }),
  closeUserDrawer: () => set({ selectedUserId: null, userDrawerMode: 'view' }),
  setUserDrawerMode: (mode) => set({ userDrawerMode: mode }),

  setBookings: (bookings) => set({ bookings: sortBookings(bookings || []) }),
  addBookingLocal: (booking) => set((state) => ({ bookings: sortBookings([...(state.bookings || []), booking]) })),
  updateBookingLocal: (bookingId, updates) => set((state) => ({
    bookings: sortBookings(
      (state.bookings || []).map((item) => (item.id === bookingId ? { ...item, ...updates } : item))
    ),
  })),
  removeBookingLocal: (bookingId) => set((state) => ({
    bookings: (state.bookings || []).filter((item) => item.id !== bookingId),
  })),

  openDrawer: (bookingId, mode = 'view') => set({ selectedBookingId: bookingId, drawerMode: mode }),
  closeDrawer: () => set({ selectedBookingId: null, drawerMode: 'view' }),
  setDrawerMode: (drawerMode) => set({ drawerMode }),

  setSearch: (search) => set((state) => ({ filters: { ...state.filters, search } })),
  setStatuses: (statuses) => set((state) => ({ filters: { ...state.filters, statuses } })),
  setTherapistIds: (therapistIds) => set((state) => ({ filters: { ...state.filters, therapistIds } })),
  setGenders: (genders) => set((state) => ({ filters: { ...state.filters, genders } })),
  resetFilters: () => set({ filters: initialFilters }),
  setCurrentDate: (currentDate) => set({ currentDate }),

  getSelectedBooking: () => {
    const { bookings, selectedBookingId } = get();
    if (!bookings || !Array.isArray(bookings)) return null;
    return bookings.find((item) => item.id === selectedBookingId) || null;
  },

  getSelectedUser: () => {
    const { users, selectedUserId } = get();
    if (!users || !Array.isArray(users)) return null;
    return users.find((item) => item.id === selectedUserId) || null;
  },
}));