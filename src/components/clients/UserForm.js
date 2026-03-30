import { useState, useMemo } from 'react';

const ROLES = ['customer', 'therapist', 'staff', 'admin'];
const COUNTRIES = [
  { id: 1, name: 'United States' },
  { id: 2, name: 'India' },
  { id: 3, name: 'Singapore' },
  { id: 4, name: 'United Kingdom' },
  { id: 5, name: 'Australia' },
];

export default function UserForm({ user, onSubmit, saving, mode = 'create' }) {
  const [form, setForm] = useState({
    name: user?.name || '',
    lastname: user?.lastname || '',
    email: user?.email || '',
    contact_number: user?.contact_number || '',
    passport_number: user?.passport_number || '',
    nationality_id: user?.nationality_id || '',
    role: user?.role?.[0] || 'customer',
    status: user?.status ?? 1,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name?.trim()) newErrors.name = 'Name is required';
    if (!form.email?.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email is invalid';
    if (!form.contact_number?.trim()) newErrors.contact_number = 'Contact number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name,
      lastname: form.lastname,
      email: form.email,
      contact_number: form.contact_number,
      passport_number: form.passport_number,
      nationality_id: form.nationality_id || null,
      role: [form.role],
      status: form.status,
    };

    await onSubmit(mode === 'edit' ? { ...user, ...payload } : payload);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>First Name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className={errors.name ? 'input-error' : ''}
            placeholder="First name"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            value={form.lastname}
            onChange={(e) => handleChange('lastname', e.target.value)}
            placeholder="Last name"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={errors.email ? 'input-error' : ''}
            placeholder="user@example.com"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label>Contact Number *</label>
          <input
            type="tel"
            value={form.contact_number}
            onChange={(e) => handleChange('contact_number', e.target.value)}
            className={errors.contact_number ? 'input-error' : ''}
            placeholder="+1234567890"
          />
          {errors.contact_number && <span className="error-text">{errors.contact_number}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Passport Number</label>
          <input
            type="text"
            value={form.passport_number}
            onChange={(e) => handleChange('passport_number', e.target.value)}
            placeholder="Passport number"
          />
        </div>
        <div className="form-group">
          <label>Role</label>
          <select value={form.role} onChange={(e) => handleChange('role', e.target.value)}>
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Status</label>
          <select value={form.status} onChange={(e) => handleChange('status', parseInt(e.target.value))}>
            <option value={1}>Active</option>
            <option value={0}>Inactive</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="primary-btn" disabled={saving}>
          {saving ? 'Saving...' : mode === 'create' ? 'Create User' : 'Update User'}
        </button>
      </div>
    </form>
  );
}
