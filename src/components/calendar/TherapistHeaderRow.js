import { GENDER_COLOR, THERAPIST_COLUMN_WIDTH, TIME_COLUMN_WIDTH } from '../../utils/constants';

export default function TherapistHeaderRow({ therapists }) {
  return (
    <div className="therapist-row">
      <div className="time-header">Time</div>
      <div className="therapist-header-list">
        {therapists.map((item) => (
          <div key={item.id} className="therapist-pill" style={{ width: THERAPIST_COLUMN_WIDTH }}>
            <span className="therapist-dot" style={{ background: GENDER_COLOR[item.gender] }}>
              {String(item.name).charAt(0)}
            </span>
            <div>
              <div className="therapist-name">{item.name}</div>
              <div className="therapist-gender">{item.gender}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}