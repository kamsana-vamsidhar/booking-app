import BookingDetails from './BookingDetails';
import BookingForm from './BookingForm';
import { useBookingStore } from '../../store/bookingStore';
import { useBookingActions } from '../common/hooks/useBookingActions';

export default function BookingDrawer() {
  const selectedBooking = useBookingStore((state) => state.getSelectedBooking());
  const selectedBookingId = useBookingStore((state) => state.selectedBookingId);
  const drawerMode = useBookingStore((state) => state.drawerMode);
  const closeDrawer = useBookingStore((state) => state.closeDrawer);
  const setDrawerMode = useBookingStore((state) => state.setDrawerMode);
  const updateBookingLocal = useBookingStore((state) => state.updateBookingLocal);
  const saving = useBookingStore((state) => state.saving);

  const { createBooking, updateBooking, cancelBooking, deleteBooking } = useBookingActions();

  // Only render drawer when explicitly needed
  const isDrawerOpen = selectedBookingId !== null || drawerMode === 'create';
  
  if (!isDrawerOpen) return null;

  const handleCheckIn = () => {
    if (!selectedBooking) return;
    updateBookingLocal(selectedBooking.id, { status: 'checkin' });
  };
   const handleCheckout = () => {
    if (!selectedBooking) return;
    updateBookingLocal(selectedBooking.id, { status: 'completed' });
  };

  return (
    <aside className="booking-drawer">
      <div className="drawer-top">
        <div>{drawerMode === 'create' ? 'Create Booking' : 'Appointment'}</div>
        <button className="text-btn" onClick={closeDrawer}>Cancel</button>
      </div>

      {drawerMode === 'create' && (
        <BookingForm onSubmit={createBooking} saving={saving} mode="create" />
      )}

      {drawerMode === 'edit' && selectedBooking && (
        <BookingForm
          booking={selectedBooking}
          onSubmit={(payload) => updateBooking(selectedBooking.id, payload)}
          saving={saving}
          mode="edit"
           />
      )}

      {drawerMode === 'view' && selectedBooking && (
        <BookingDetails
          booking={selectedBooking}
          onEdit={() => setDrawerMode('edit')}
          onCancel={() => cancelBooking(selectedBooking.id)}
          onDelete={() => deleteBooking(selectedBooking.id)}
          onCheckIn={handleCheckIn}
          onCheckout={handleCheckout}
        />
      )}
    </aside>
  );
}