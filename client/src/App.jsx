import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ConfigBanner from './components/ConfigBanner';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import CreateTrip from './pages/CreateTrip';
import Itinerary from './pages/Itinerary';
import Weather from './pages/Weather';
import NearbyPlaces from './pages/NearbyPlaces';
import Hotels from './pages/Hotels';
import ExpenseTracker from './pages/ExpenseTracker';
import SavedTrips from './pages/SavedTrips';
import Profile from './pages/Profile';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ConfigBanner />
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-trip" element={<CreateTrip />} />
            <Route path="/itinerary" element={<Itinerary />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/places" element={<NearbyPlaces />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/expenses" element={<ExpenseTracker />} />
            <Route path="/saved-trips" element={<SavedTrips />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
