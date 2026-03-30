import UserForm from './UserForm';
import UserDetails from './UserDetails';
import { useBookingStore } from '../../store/bookingStore';
import { useClientActions } from './useClientActions';

export default function UserDrawer() {
  const selectedUser = useBookingStore((state) => state.getSelectedUser());
  const selectedUserId = useBookingStore((state) => state.selectedUserId);
  const userDrawerMode = useBookingStore((state) => state.userDrawerMode);
  const closeUserDrawer = useBookingStore((state) => state.closeUserDrawer);
  const setUserDrawerMode = useBookingStore((state) => state.setUserDrawerMode);
  const saving = useBookingStore((state) => state.saving);

  const { createUser } = useClientActions();

  // Only render drawer when explicitly needed
  const isDrawerOpen = selectedUserId !== null || userDrawerMode === 'create';

  if (!isDrawerOpen) return null;

  const handleEdit = () => {
    setUserDrawerMode('edit');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      // TODO: Implement delete functionality
      closeUserDrawer();
    }
  };

  return (
    <aside className="booking-drawer user-drawer">
      <div className="drawer-top">
        <div>
          {userDrawerMode === 'create'
            ? 'Create User'
            : userDrawerMode === 'edit'
            ? 'Edit User'
            : 'User Details'}
        </div>
        <button className="text-btn" onClick={closeUserDrawer}>
          Cancel
        </button>
      </div>

      {userDrawerMode === 'create' && (
        <UserForm onSubmit={createUser} saving={saving} mode="create" />
      )}

      {userDrawerMode === 'view' && selectedUser && (
        <UserDetails
          user={selectedUser}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onClose={closeUserDrawer}
        />
      )}

      {userDrawerMode === 'edit' && selectedUser && (
        <UserForm
          user={selectedUser}
          onSubmit={() => {
            // TODO: Implement update functionality
            closeUserDrawer();
          }}
          saving={saving}
          mode="edit"
        />
      )}
    </aside>
  );
}
