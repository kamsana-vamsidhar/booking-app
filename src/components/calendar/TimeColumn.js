import { SLOT_HEIGHT, TIME_COLUMN_WIDTH } from '../../utils/constants';

export default function TimeColumn({ timeSlots }) {
  return (
    <div className="time-column" style={{ width: TIME_COLUMN_WIDTH }}>
      {timeSlots.map((slot) => (
        <div key={slot.toISOString()} className="time-slot" style={{ height: SLOT_HEIGHT }}>
          <span>{slot.format('hh:mm')}</span>
          <span>{slot.format('A')}</span>
        </div>
      ))}
    </div>
  );
}