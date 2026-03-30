import { useBookingStore } from '../../store/bookingStore';

export default function ErrorBanner() {
  const error = useBookingStore((state) => state.error);
  const clearError = useBookingStore((state) => state.clearError);

  if (!error) return null;

  return (
    <div className="error-banner">
      <span>{error}</span>
      <button className="text-btn" onClick={clearError}>Dismiss</button>
    </div>
  );
}