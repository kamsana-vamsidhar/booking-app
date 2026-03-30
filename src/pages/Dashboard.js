import { useEffect } from 'react';
import Header from '../components/layout/Header';
import SearchBar from '../components/filters/SearchBar';
import FilterPopover from '../components/filters/FilterPopover';
import BookingBoard from '../components/calendar/BookingBoard';
import BookingDrawer from '../components/booking/BookingDrawer';
import ErrorBanner from '../components/common/ErrorBanner';
import Loader from '../components/common/Loader';
import Clients from './Clients';
import UserDrawer from '../components/clients/UserDrawer';
import { useBookingStore } from '../store/bookingStore';
import { useBookingActions } from '../components/common/hooks/useBookingActions';

export default function Dashboard() {
  const loading = useBookingStore((state) => state.loading);
  const initialized = useBookingStore((state) => state.initialized);
  const currentTab = useBookingStore((state) => state.currentTab);
  const openDrawer = useBookingStore((state) => state.openDrawer);
  const setDrawerMode = useBookingStore((state) => state.setDrawerMode);
  const { loadBookings } = useBookingActions();

  useEffect(() => {
    loadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreate = () => {
    setDrawerMode('create');
    openDrawer(null, 'create');
  };

  const isHomeTab = currentTab === 'Home';

  return (
    <div className="page-shell">
      <Header />

      {isHomeTab && (
        <div className="toolbar">
          <div className="toolbar-left">
            <div>
              <div className="branch-name">Liat Towers</div>
              <div className="muted-text">Display: 15 Min</div>
            </div>
          </div>

          <div className="toolbar-right"><SearchBar />
            <FilterPopover />
            <button className="plain-btn">Today</button>
            <button className="plain-btn">◀</button>
            <button className="plain-btn">▶</button>
            <button className="primary-btn" onClick={openCreate}>New Booking</button>
          </div>
        </div>
      )}

      <ErrorBanner />

      {isHomeTab ? (
        <div className="dashboard-body">
          <div className="board-section">
            {!initialized ? <Loader /> : loading ? <Loader /> : <BookingBoard />}
          </div>
          {initialized && <BookingDrawer />}
        </div>
      ) : currentTab === 'Clients' ? (
        <div className="dashboard-body">
          <div className="board-section">
            <Clients />
          </div>
          <UserDrawer />
        </div>
      ) : (
        <div className="tab-content">
          <div className="coming-soon">🚀 Coming Soon</div>
        </div>
      )}
    </div>
  );
}