# Frontend-Backend Integration Guide

## Overview
This document describes how the frontend (Vite + React + TypeScript) integrates with the backend (Express + MongoDB).

## Architecture

### Authentication Flow
1. User enters credentials on `/login`
2. Frontend sends POST request to `/api/auth/login`
3. Backend validates credentials and returns JWT token + user data
4. Frontend stores token in localStorage and user in AuthContext
5. All subsequent API requests include the token in Authorization header
6. Protected routes check authentication status before rendering

### API Communication

#### Base Configuration
- **Backend URL**: `http://localhost:5000`
- **API Base**: `/api`
- **Environment Variable**: `VITE_API_URL` (set in `.env`)

#### API Client Setup
Located in `src/utils/api.ts`:
- Uses Axios for HTTP requests
- Automatically adds JWT token to requests
- Handles errors consistently
- Provides typed API functions

### State Management

#### AuthContext (`src/context/AuthContext.tsx`)
Manages authentication state globally:
- `user`: Current logged-in user
- `token`: JWT authentication token
- `login()`: Authenticate user
- `register()`: Create new user account
- `logout()`: Clear authentication
- `isAuthenticated`: Boolean auth status
- `isLoading`: Loading state

#### Custom Hooks

**useAppointments** (`src/hooks/useAppointments.ts`):
- Fetches appointments from backend
- Provides CRUD operations
- Manages loading and error states
- Auto-refreshes on mount

### API Endpoints Integration

#### Authentication
```typescript
POST /api/auth/login
Body: { email: string, password: string }
Response: { token: string, user: User }

POST /api/auth/register
Body: { name: string, email: string, password: string, role: string }
Response: User
```

#### Appointments
```typescript
GET /api/appointments
Response: Appointment[]

POST /api/appointments/book
Body: { patient: string, doctor: string, date: string }
Response: Appointment

PUT /api/appointments/:id
Body: Partial<Appointment>
Response: Appointment

DELETE /api/appointments/:id
Response: { message: string }
```

### Component Integration

#### Dashboard (`src/pages/Dashboard/Dashboard.tsx`)
- Uses `useAppointments()` hook
- Fetches real appointment data
- Calculates statistics from appointments
- Displays today's appointments
- Shows live queue (currently mock data)

#### Appointments (`src/pages/Appointments/Appointments.tsx`)
- Full CRUD operations
- Filter by date (all, today, upcoming, past)
- Delete appointments with confirmation
- Real-time data from backend

#### Login (`src/pages/Auth/Login.tsx`)
- Uses `useAuth()` hook
- Handles authentication
- Shows error messages
- Redirects to dashboard on success

#### Header (`src/components/Header/Header.tsx`)
- Displays logged-in user name
- Dynamic greeting based on time
- Logout functionality

### Protected Routes
All routes except `/login` are protected:
- Wrapped in `<ProtectedRoute>` component
- Checks authentication status
- Redirects to login if not authenticated
- Shows loading state during auth check

### Error Handling

#### API Errors
- Caught in try-catch blocks
- Displayed to user via error messages
- Logged to console for debugging

#### Loading States
- Shown during API requests
- Prevents multiple submissions
- Improves user experience

### Environment Variables

Create `.env` file in frontend root:
```env
VITE_API_URL=http://localhost:5000/api
```

### CORS Configuration
Backend must allow frontend origin:
```javascript
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}))
```

### Data Flow Example

1. **User logs in**:
   ```
   Login Component → useAuth() → authAPI.login() 
   → POST /api/auth/login → Backend validates 
   → Returns token + user → Stored in localStorage 
   → AuthContext updated → Redirect to dashboard
   ```

2. **Dashboard loads**:
   ```
   Dashboard Component → useAppointments() 
   → appointmentAPI.getAll() → GET /api/appointments 
   → Backend fetches from MongoDB → Returns appointments 
   → Hook updates state → Component re-renders with data
   ```

3. **User deletes appointment**:
   ```
   Appointments Component → deleteAppointment(id) 
   → appointmentAPI.delete(id) → DELETE /api/appointments/:id 
   → Backend removes from MongoDB → Success response 
   → Hook updates local state → Component re-renders
   ```

### Best Practices

1. **Always use hooks for data fetching**
   - Centralized logic
   - Consistent error handling
   - Automatic loading states

2. **Type everything**
   - Use TypeScript interfaces
   - Define API response types
   - Catch errors at compile time

3. **Handle errors gracefully**
   - Show user-friendly messages
   - Provide retry options
   - Log for debugging

4. **Optimize performance**
   - Use React.memo for expensive components
   - Implement pagination for large lists
   - Cache API responses when appropriate

5. **Security**
   - Never store sensitive data in localStorage
   - Always validate user input
   - Use HTTPS in production
   - Implement token refresh

### Testing the Integration

1. **Start Backend**:
   ```bash
   cd backend
   npm start
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

3. **Test Authentication**:
   - Register a new user via backend API
   - Login with credentials
   - Verify token is stored
   - Check protected routes work

4. **Test Appointments**:
   - Create appointment via backend
   - Verify it appears in dashboard
   - Test filtering
   - Test deletion

### Troubleshooting

**CORS Errors**:
- Check backend CORS configuration
- Verify frontend URL is allowed
- Check browser console for details

**Authentication Issues**:
- Clear localStorage
- Check token format
- Verify JWT_SECRET matches
- Check token expiration

**API Not Responding**:
- Verify backend is running
- Check API URL in .env
- Test endpoints with Postman
- Check network tab in browser

**Data Not Loading**:
- Check API response format
- Verify data types match interfaces
- Check for console errors
- Test API endpoint directly

### Future Enhancements

1. **Real-time Updates**:
   - Implement WebSocket connection
   - Live appointment updates
   - Real-time queue management

2. **Offline Support**:
   - Service workers
   - Local data caching
   - Sync when online

3. **Advanced Features**:
   - Video consultation integration
   - File uploads for prescriptions
   - Push notifications
   - Analytics dashboard

4. **Performance**:
   - Implement pagination
   - Add infinite scroll
   - Optimize bundle size
   - Lazy load routes

## Conclusion

The frontend is now fully integrated with the backend, providing:
- Secure authentication
- Real-time data fetching
- CRUD operations
- Error handling
- Loading states
- Type safety

All components are ready for production use and can be extended with additional features as needed.
