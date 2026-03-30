export default function UserDetails({ user, onEdit, onDelete, onClose }) {
  if (!user) return null;

  return (
    <div className="user-details">
      <div className="detail-section">
        <h3>Personal Information</h3>
        <div className="detail-row">
          <span className="detail-label">Name:</span>
          <span className="detail-value">{user.name || user.lastname || 'N/A'}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Email:</span>
          <span className="detail-value">{user.email || '-'}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Contact:</span>
          <span className="detail-value">{user.contact_number || '-'}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Passport:</span>
          <span className="detail-value">{user.passport_number || '-'}</span>
        </div>
      </div>

      <div className="detail-section">
        <h3>Account Details</h3>
        <div className="detail-row">
          <span className="detail-label">Role:</span>
          <span className="detail-value">{user.role?.[0] || 'customer'}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Status:</span>
          <span className={`status-badge ${user.status === 1 ? 'active' : 'inactive'}`}>
            {user.status === 1 ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Created:</span>
          <span className="detail-value">
            {user.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Last Updated:</span>
          <span className="detail-value">
            {user.updated_at ? new Date(user.updated_at).toLocaleDateString() : '-'}
          </span>
        </div>
      </div>

      <div className="detail-actions">
        <button className="primary-btn" onClick={onEdit}>
          Edit User
        </button>
        <button className="danger-btn" onClick={onDelete}>
          Delete User
        </button>
        <button className="text-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
