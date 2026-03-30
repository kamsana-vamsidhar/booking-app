import { STATUS_META } from '../../utils/constants';

export default function StatusBadge({ status }) {
  const meta = STATUS_META[status] || STATUS_META.confirmed;

  return (
    <span
      className="status-badge"
      style={{
        background: meta.color,
        border: '1px solid ' + meta.border,
        color: meta.text,
      }}
    >
      {meta.label}
    </span>
  );
}