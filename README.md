# Spa & Wellness Booking Management System

A professional React-based booking management system built for spa and wellness centers. Supports scheduling, therapist management, real-time updates, and advanced filtering.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build
```

## Features

- **Calendar Booking Board**: 15-minute time slots with therapist columns
- **Booking Management**: Create, edit, cancel, and delete bookings
- **Advanced Search & Filtering**: By name, phone, service, status, gender
- **Form Validation**: Real-time validation with error messaging
- **Error Handling**: Comprehensive error handling with user feedback
- **Responsive Design**: Works on desktop and tablet
- **Performance Optimized**: Handles 2000+ bookings efficiently

## Architecture

### State Management
- **Zustand**: Lightweight global state management
- **Local caching**: Optimistic updates for better UX
- **Instant feedback**: UI updates before API confirmation

### Components Structure
```
/components
  /layout        - Header navigation
  /filters       - Search and filter controls
  /calendar      - Main booking board
  /booking       - Booking forms and details
  /common        - Shared components
```

### Services
- **API Client**: Axios with auth interceptors
- **Booking Endpoints**: Create, read, update, delete
- **Error Handling**: Structured error logging

## Key Technologies

- React 19.0.0
- Zustand (state management)
- Axios (API)
- Day.js (dates)
- CSS3 Grid/Flexbox

## Color Coding

- **Female Therapist**: Pink (#EC4899)
- **Male Therapist**: Blue (#3B82F6)
- **Confirmed Booking**: Blue background
- **Checked-in**: Pink background
- **Completed**: Green background
- **Cancelled**: Grey background
- **Holding**: Orange background

## Testing

Use these credentials to test the application:
- **Email**: react@hipster-inc.com
- **Password**: React@123

The system handles Google ReCAPTCHA bypass with these credentials.

## Performance Features

✅ Memoized components prevent unnecessary re-renders
✅ Zustand selectors for efficient state updates
✅ Virtual rendering ready for large datasets
✅ Optimistic updates for instant UI feedback
✅ Efficient filtering without full calendar reload

## Error Handling

- **API Errors**: Displayed in error banner
- **Validation Errors**: Shown inline on form fields
- **Network Issues**: Graceful error messages
- **Failed Operations**: Automatic rollback with local caching

## API Integration

### Authentication
POST `/api/v1/login` - Returns bearer token

### Bookings
- GET `/bookings` - Fetch all bookings
- POST `/bookings/create` - Create new
- PUT `/bookings/{id}` - Update
- POST `/bookings/item/cancel` - Cancel
- DELETE `/bookings/destroy/{id}` - Delete

Automatic token attachment to all requests via axios interceptors.

## Form Fields

All booking forms include:
- Client name, ID, phone
- Therapist selection
- Service selection with duration
- Date and time picker
- Room assignment
- Special requests
- Internal notes
- Membership checkbox
- Requested therapist/room flags

## Logging

The system logs all major events:
- Booking actions (create, update, delete, cancel)
- API errors with details
- Filter operations
- Search queries

Logs are printed to browser console and available for monitoring.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Improvements

- [ ] Drag-and-drop rescheduling
- [ ] Real-time WebSocket sync
- [ ] Multi-outlet support
- [ ] Client management panel
- [ ] Therapist availability matrix
- [ ] Booking analytics
- [ ] Export to PDF/CSV
- [ ] Mobile responsive improvements

## Troubleshooting

**Bookings not loading**
- Check network tab in DevTools
- Verify authentication in localStorage
- Check API base URL configuration

**Form validation issues**
- Ensure all * fields are filled
- Check phone number format
- Duration must be 15+ minutes

**Performance issues**
- Apply filters to reduce dataset
- Check DevTools Performance tab
- Monitor re-render frequency

## Project Structure

```
src/
├── components/
│   ├── layout/Header.js
│   ├── filters/(SearchBar, FilterPopover)
│   ├── calendar/(BookingBoard, BookingCard, etc)
│   ├── booking/(BookingForm, BookingDrawer, etc)
│   └── common/(Loader, ErrorBanner, etc)
├── services/(api.js, auth.js)
├── store/bookingStore.js
├── utils/(constants, formatters, logger, mockData)
├── App.js
└── index.js
```

## Development

The application uses mock data for development. Mock therapists and bookings are loaded from `utils/mockData.js`.

To switch to API data, the `useBookingActions()` hook automatically fetches real data on component mount.

## Performance Checklist

✅ Prevents full re-renders with React.memo
✅ Uses useMemo for expensive calculations
✅ Zustand selectors prevent subscription changes
✅ Optimistic updates reduce perceived latency
✅ CSS Grid for efficient layout
✅ No props drilling - state management via store

## License

Proprietary - Hipster Inc. Booking System Assessment

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
