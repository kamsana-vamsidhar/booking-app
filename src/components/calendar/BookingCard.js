import React from 'react';
import { STATUS_META } from '../../utils/constants';

const BookingCard = React.memo(function BookingCard({ booking, style, onClick, onDragStart, onDropSlot }) {
  const meta = STATUS_META[booking.status] || STATUS_META.confirmed;

  return (
    <div
      className="booking-card"
      style={{
        ...style,
        background: meta.color,
        border: '1px solid ' + meta.border,
        color: meta.text,
      }}
      onClick={onClick}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDropSlot}
    >
      <div className="booking-service">{booking.service}</div>
      <div className="booking-client">{booking.clientId}</div>
      <div className="booking-client">{booking.clientName}</div>
      <div className="booking-icons">
        {booking.membership ? <span title="Membership">🟢</span> : null}
        {booking.requestedTherapist ? <span title="Requested Therapist">T</span> : null}
        {booking.requestedRoom ? <span title="Requested Room">R</span> : null}
        <span title="Status">{booking.status === 'cancelled' ? '⛔' : '⏺'}</span>
      </div>
    </div>
  );
});

export default BookingCard;