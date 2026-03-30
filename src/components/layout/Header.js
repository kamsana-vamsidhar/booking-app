import { useBookingStore } from '../../store/bookingStore';

export default function Header() {
  const currentTab = useBookingStore((state) => state.currentTab);
  const setCurrentTab = useBookingStore((state) => state.setCurrentTab);

  const tabs = ['Home', 'Therapists', 'Sales', 'Clients', 'Transactions', 'Reports'];

  return (
    <header className="top-header">
      <div className="logo">Logo</div>
      <nav className="top-nav">
        {tabs.map((tab) => (
          <span
            key={tab}
            className={currentTab === tab ? 'active' : ''}
            onClick={() => setCurrentTab(tab)}
            style={{ cursor: 'pointer' }}
          >
            {tab}
          </span>
        ))}
      </nav>
      <div className="header-icons">
        <span>🔔</span>
        <span>👤</span>
      </div>
    </header>
  );
}