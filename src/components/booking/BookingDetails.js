import { formatDate, formatTime } from '../../utils/formatters';
import StatusBadge from './StatusBadge';

export default function BookingDetails({ booking, onEdit, onCancel, onDelete, onCheckIn, onCheckout }) {
  if (!booking) return null;

  return (
    <div className="drawer-body">
      <div className="drawer-header-actions">
        <StatusBadge status={booking.status} />
        <div className="drawer-action-row">
          {booking.status === 'confirmed' && <button className="primary-btn" onClick={onCheckIn}>Check-in</button>}
          {booking.status === 'checkin' && <button className="primary-btn" onClick={onCheckout}>Checkout</button>}
        </div>
      </div>

      <div className="detail-grid top-gap">
        <div>{formatDate(booking.startAt)}</div>
        <div>{formatTime(booking.startAt)}</div>
      </div>

      <div className="client-card">
        <div className="client-avatar">{booking.clientName?.charAt(0)}</div>
        <div>
          <div className="client-name">{booking.clientId} {booking.clientName}</div>
          <div className="muted-text">Phone: {booking.phone}</div>
          {booking.membership ? <div className="muted-text">Apply membership discount</div> : null}
        </div>
      </div>

      <div className="service-box">
        <div className="service-title">{booking.service}</div>
        <div className="muted-text">With: {booking.therapistName}</div>
        <div className="muted-text">For: {booking.duration} min</div>
        <div className="muted-text">At: {formatTime(booking.startAt)}</div>
        <div className="muted-text">Using: {booking.room}</div>
        <div className="muted-text">Requests: {booking.requests || 'None'}</div>
      </div>
       {booking.notes ? <div className="notes-box">{booking.notes}</div> : null}

      <div className="booking-detail-block">
        <div className="section-title">Booking details</div>
        <div className="muted-text">Source: {booking.source}</div>
      </div>

      <div className="drawer-footer-actions">
        <button className="plain-btn" onClick={onEdit}>Edit</button>
        <button className="warn-btn" onClick={onCancel}>Cancel Booking</button>
        <button className="danger-btn" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}