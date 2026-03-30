import { useMemo, useState } from 'react';
import { useBookingStore } from '../../store/bookingStore';

const allStatuses = ['confirmed', 'checkin', 'cancelled', 'completed', 'holding'];

export default function FilterPopover() {
  const [open, setOpen] = useState(false);
  const therapists = useBookingStore((state) => state.therapists);
  const filters = useBookingStore((state) => state.filters);
  const setStatuses = useBookingStore((state) => state.setStatuses);
  const setTherapistIds = useBookingStore((state) => state.setTherapistIds);
  const setGenders = useBookingStore((state) => state.setGenders);
  const resetFilters = useBookingStore((state) => state.resetFilters);

  const selectedTherapists = useMemo(() => new Set(filters.therapistIds), [filters.therapistIds]);
  const selectedStatuses = useMemo(() => new Set(filters.statuses), [filters.statuses]);
  const selectedGenders = useMemo(() => new Set(filters.genders), [filters.genders]);

  const toggleStatus = (value) => {
    const next = selectedStatuses.has(value)
      ? filters.statuses.filter((item) => item !== value)
       : [...filters.statuses, value];
    setStatuses(next);
  };

  const toggleTherapist = (value) => {
    const next = selectedTherapists.has(value)
      ? filters.therapistIds.filter((item) => item !== value)
      : [...filters.therapistIds, value];
    setTherapistIds(next);
  };

  const toggleGender = (value) => {
    const next = selectedGenders.has(value)
      ? filters.genders.filter((item) => item !== value)
      : [...filters.genders, value];
    setGenders(next);
  };
  return (
    <div className="filter-wrap">
      <button className="plain-btn" onClick={() => setOpen((prev) => !prev)}>Filter</button>

      {open && (
        <div className="filter-popover">
          <div className="filter-block">
            <p className="filter-title">Show by group</p>
            <label><input type="checkbox" checked={selectedGenders.has('male')} onChange={() => toggleGender('male')} /> Male</label>
            <label><input type="checkbox" checked={selectedGenders.has('female')} onChange={() => toggleGender('female')} /> Female</label>
          </div>

          <div className="filter-block">
            <p className="filter-title">Booking Status</p>
            {allStatuses.map((status) => (
              <label key={status}>
                <input
                  type="checkbox"
                  checked={selectedStatuses.has(status)}
                  onChange={() => toggleStatus(status)}
                />
                {status}
                </label>
            ))}
          </div>

          <div className="filter-block">
            <div className="row-between">
              <p className="filter-title">Select Therapist</p>
              <button className="text-btn" onClick={() => setTherapistIds(therapists.map((item) => item.id))}>Select All</button>
            </div>
            <div className="scroll-list">
              {therapists.map((item) => (
                <label key={item.id}>
                  <input
                    type="checkbox"
                    checked={selectedTherapists.has(item.id)}
                    onChange={() => toggleTherapist(item.id)}
                  />
                  {item.name}
                </label>
              ))}
            </div>
          </div>
           <button className="clear-btn" onClick={resetFilters}>Clear Filter (Return to Default)</button>
        </div>
      )}
    </div>
  );
}