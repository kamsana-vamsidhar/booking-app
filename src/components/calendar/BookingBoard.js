import { useMemo, useRef, useState } from 'react';
import dayjs from 'dayjs';
import BookingCard from './BookingCard';
import TherapistHeaderRow from './TherapistHeaderRow';
import TimeColumn from './TimeColumn';
import { useBookingStore } from '../../store/bookingStore';
import { buildTimeSlots } from '../../utils/formatters';
import { SLOT_HEIGHT, THERAPIST_COLUMN_WIDTH, TIME_COLUMN_WIDTH } from '../../utils/constants';
import { filterVisibleBookings, getBookingLayout } from './boardHelpers';

export default function BookingBoard() {
  const boardRef = useRef(null);
  const therapists = useBookingStore((state) => state.therapists);
  const bookings = useBookingStore((state) => state.bookings);
  const filters = useBookingStore((state) => state.filters);
  const openDrawer = useBookingStore((state) => state.openDrawer);

  const [draggingBooking, setDraggingBooking] = useState(null);
  const timeSlots = useMemo(() => buildTimeSlots(), []);
  const visibleTherapists = useMemo(() => {
    if (!filters?.therapistIds?.length && !filters?.genders?.length) return therapists || [];
    return (therapists || []).filter((item) => {
      if (filters?.therapistIds?.length && !filters.therapistIds.includes(item.id)) return false;
      if (filters?.genders?.length && !filters.genders.includes(item.gender)) return false;
      return true;
    });
  }, [therapists, filters]);

  const totalHeight = timeSlots.length * SLOT_HEIGHT;
  const totalWidth = visibleTherapists.length * THERAPIST_COLUMN_WIDTH;

  return (
    <div className="board-shell">
      <TherapistHeaderRow therapists={visibleTherapists} />

      <div className="board-content" ref={boardRef}>
        <TimeColumn timeSlots={timeSlots} />

        <div className="board-columns-area" style={{ width: totalWidth, overflowX: 'auto' }}>
          {visibleTherapists.map((therapist) => {
            const therapistBookings = filterVisibleBookings(bookings || [], therapist.id, filters, therapists || []);
            return (
              <div
                key={therapist.id}
                className="therapist-column-cell"
                style={{ width: THERAPIST_COLUMN_WIDTH, height: totalHeight, display: 'inline-block' }}
              >
                <div className="therapist-column-inner" style={{ width: THERAPIST_COLUMN_WIDTH, height: totalHeight }}>
                  {timeSlots.map((slot) => (
                    <div
                      key={slot.toISOString()}
                      className="board-slot"
                      style={{ height: SLOT_HEIGHT }}
                      onDragOver={(e) => e.preventDefault()}
                    />
                  ))}

                  {therapistBookings.map((booking) => {
                    const layout = getBookingLayout(booking);
                    return (
                      <BookingCard
                        key={booking.id}
                        booking={booking}
                        style={{
                          position: 'absolute',
                          left: 6,
                          right: 6,
                          top: layout.top,
                          height: layout.height - 4,
                        }}
                        onClick={() => openDrawer(booking.id, 'view')}
                        onDragStart={() => setDraggingBooking(booking)}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}