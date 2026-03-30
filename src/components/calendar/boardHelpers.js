import dayjs from 'dayjs';
import { SLOT_HEIGHT, SLOT_MINUTES, THERAPIST_COLUMN_WIDTH } from '../../utils/constants';
import { minutesFromStart } from '../../utils/formatters';

export const getBookingLayout = (booking) => {
  const top = (minutesFromStart(booking.startAt) / SLOT_MINUTES) * SLOT_HEIGHT;
  const height = (booking.duration / SLOT_MINUTES) * SLOT_HEIGHT;
  return { top, height };
};

export const filterVisibleBookings = (bookings, therapistId, filters, therapists) => {
  const therapistMap = new Map(therapists.map((item) => [item.id, item]));
  const search = filters.search.toLowerCase().trim();

  return bookings.filter((item) => {
    if (therapistId && item.therapistId !== therapistId) return false;
    if (filters.statuses.length && !filters.statuses.includes(item.status)) return false;
    if (filters.therapistIds.length && !filters.therapistIds.includes(item.therapistId)) return false;

    const therapist = therapistMap.get(item.therapistId);
    if (filters.genders.length && therapist && !filters.genders.includes(therapist.gender)) return false;

    if (search) {
         const haystack = [item.clientName, item.phone, item.service, item.therapistName].join(' ').toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    return true;
  });
};
export const buildColumnStyle = (index) => ({
  position: 'absolute',
  left: index * THERAPIST_COLUMN_WIDTH,
  top: 0,
  width: THERAPIST_COLUMN_WIDTH,
  height: '100%',
  borderRight: '1px solid #ececec',
});

export const canPlaceBooking = (nextStartAt) => dayjs(nextStartAt).isValid();