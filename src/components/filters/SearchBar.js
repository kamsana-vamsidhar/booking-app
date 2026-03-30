import { useBookingStore } from '../../store/bookingStore';

export default function SearchBar() {
  const search = useBookingStore((state) => state.filters.search);
  const setSearch = useBookingStore((state) => state.setSearch);

  return (
    <input
      className="search-input"
      placeholder="Search Sales by phone/name"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}