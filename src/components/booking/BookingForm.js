import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { useBookingStore } from '../../store/bookingStore';

const BOOKING_SERVICES = [
  '90 Min Tu Na / Acupressure',
  '60 Min Slimming Massage',
  '30 Min Facial Massage',
  '45 Min Thai Massage',
  '60 Min Swedish Massage',
  '75 Min Hot Stone',
  '90 Min Full Body Therapy',
];

const defaultForm = {
  clientName: '',
  clientId: '',
  phone: '',
  therapistId: '',
  therapistName: '',
  service: '',
  duration: 60,
  startAt: dayjs().hour(9).minute(30).second(0).millisecond(0).toISOString(),
  room: '',
  status: 'confirmed',
  requestedTherapist: false,
  requestedRoom: false,
  notes: '',
  source: 'Website',
  requests: '',
  membership: false,
};

export default function BookingForm({ booking, onSubmit, saving, mode = 'create' }) {
  const therapists = useBookingStore((state) => state.therapists) || [];
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (booking) {
      setForm({
        ...booking,
        therapistId: String(booking.therapistId),
      });
    } else {
      setForm(defaultForm);
    }
  }, [booking]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.clientName?.trim()) nextErrors.clientName = 'Client name is required';
    if (!form.phone?.trim()) nextErrors.phone = 'Phone is required';
    if (!form.therapistId) nextErrors.therapistId = 'Therapist is required';
    if (!form.service?.trim()) nextErrors.service = 'Service is required';
    if (!form.duration || form.duration < 15) nextErrors.duration = 'Duration must be at least 15 minutes';
    if (!form.room?.trim()) nextErrors.room = 'Room is required';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const therapist = therapists.find((t) => String(t.id) === String(form.therapistId));
    const payload = {
      ...form,
      therapistId: Number(form.therapistId),
      therapistName: therapist?.name || form.therapistName,
      endAt: dayjs(form.startAt).add(Number(form.duration), 'minute').toISOString(),
    };

    onSubmit(payload);
  };

  const therapistOptions = useMemo(() => therapists || [], [therapists]);
  const roomOptions = ['801', '802', '803', '804', '805', '806', '806 Couples Room'];

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <div className="drawer-body">
        {/* Client Info */}
        <div className="form-section">
          <label className="form-label">
            Client Name
            <input
              type="text"
              className={errors.clientName ? 'form-input error' : 'form-input'}
              value={form.clientName}
              onChange={(e) => updateField('clientName', e.target.value)}
              placeholder="Full name"
            />
            {errors.clientName && <span className="error-text">{errors.clientName}</span>}
          </label>

          <label className="form-label">
            Client ID
            <input
              type="text"
              className="form-input"
              value={form.clientId}
              onChange={(e) => updateField('clientId', e.target.value)}
              placeholder="e.g., 92214868"
            />
          </label>

          <label className="form-label">
            Phone
            <input
              type="tel"
              className={errors.phone ? 'form-input error' : 'form-input'}
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="Phone number"
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </label>
        </div>

        {/* Therapist & Service */}
        <div className="form-section">
          <label className="form-label">
            Therapist
            <select
              className={errors.therapistId ? 'form-input error' : 'form-input'}
              value={form.therapistId}
              onChange={(e) => {
                const therapist = therapistOptions.find((t) => String(t.id) === e.target.value);
                updateField('therapistId', e.target.value);
                if (therapist) updateField('therapistName', therapist.name);
              }}
            >
              <option value="">Select therapist</option>
              {therapistOptions.map((therapist) => (
                <option key={therapist.id} value={String(therapist.id)}>
                  {therapist.name} ({therapist.gender})
                </option>
              ))}
            </select>
            {errors.therapistId && <span className="error-text">{errors.therapistId}</span>}
          </label>

          <label className="form-label">
            <input
              type="checkbox"
              checked={form.requestedTherapist}
              onChange={(e) => updateField('requestedTherapist', e.target.checked)}
            />
            Client requested this therapist
          </label>
        </div>

        {/* Service & Duration */}
        <div className="form-section">
          <label className="form-label">
            Service
            <select
              className={errors.service ? 'form-input error' : 'form-input'}
              value={form.service}
              onChange={(e) => updateField('service', e.target.value)}
            >
              <option value="">Select service</option>
              {BOOKING_SERVICES.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
            {errors.service && <span className="error-text">{errors.service}</span>}
          </label>

          <label className="form-label">
            Duration (minutes)
            <select
              className={errors.duration ? 'form-input error' : 'form-input'}
              value={form.duration}
              onChange={(e) => updateField('duration', Number(e.target.value))}
            >
              {[15, 30, 45, 60, 75, 90, 120].map((dur) => (
                <option key={dur} value={dur}>
                  {dur} min
                </option>
              ))}
            </select>
            {errors.duration && <span className="error-text">{errors.duration}</span>}
          </label>
        </div>

        {/* Date & Time */}
        <div className="form-section">
          <label className="form-label">
            Start Date & Time
            <input
              type="datetime-local"
              className="form-input"
              value={dayjs(form.startAt).format('YYYY-MM-DDTHH:mm')}
              onChange={(e) => {
                const isoString = dayjs(e.target.value).toISOString();
                updateField('startAt', isoString);
              }}
            />
          </label>
        </div>

        {/* Room & Requests */}
        <div className="form-section">
          <label className="form-label">
            Room
            <select
              className={errors.room ? 'form-input error' : 'form-input'}
              value={form.room}
              onChange={(e) => updateField('room', e.target.value)}
            >
              <option value="">Select room</option>
              {roomOptions.map((room) => (
                <option key={room} value={room}>
                  {room}
                </option>
              ))}
            </select>
            {errors.room && <span className="error-text">{errors.room}</span>}
          </label>

          <label className="form-label">
            <input
              type="checkbox"
              checked={form.requestedRoom}
              onChange={(e) => updateField('requestedRoom', e.target.checked)}
            />
            Client requested this room
          </label>
        </div>

        {/* Additional Info */}
        <div className="form-section">
          <label className="form-label">
            Status
            <select
              className="form-input"
              value={form.status}
              onChange={(e) => updateField('status', e.target.value)}
            >
              <option value="confirmed">Confirmed</option>
              <option value="checkin">Check-in</option>
              <option value="completed">Completed</option>
              <option value="holding">Holding</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </label>

          <label className="form-label">
            Source
            <select
              className="form-input"
              value={form.source}
              onChange={(e) => updateField('source', e.target.value)}
            >
              <option value="Website">Website</option>
              <option value="Phone">Phone</option>
              <option value="Walk-in">Walk-in</option>
            </select>
          </label>

          <label className="form-label">
            Special Requests
            <textarea
              className="form-input"
              value={form.requests}
              onChange={(e) => updateField('requests', e.target.value)}
              placeholder="e.g., Soft pressure, Use certain products, etc."
              rows="2"
            />
          </label>

          <label className="form-label">
            Notes
            <textarea
              className="form-input"
              value={form.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder="Internal notes"
              rows="2"
            />
          </label>

          <label className="form-label">
            <input
              type="checkbox"
              checked={form.membership}
              onChange={(e) => updateField('membership', e.target.checked)}
            />
            Apply membership discount
          </label>
        </div>

        {/* Submit */}
        <div className="drawer-footer-actions">
          <button type="submit" className="primary-btn" disabled={saving}>
            {saving ? 'Saving...' : mode === 'create' ? 'Create Booking' : 'Update Booking'}
          </button>
        </div>
      </div>
    </form>
  );
}

