import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Bookmark, Wallet, MapPin, Calendar, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';
import TripCard from '../components/TripCard';

export default function Dashboard() {
  const { user, profile, getToken } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrips();
  }, []);

  async function loadTrips() {
    try {
      const { trips: data } = await api.trips.list(getToken());
      setTrips(data || []);
    } catch {
      toast.error('Failed to load trips');
    } finally {
      setLoading(false);
    }
  }

  const today = new Date();
  const upcoming = trips.filter((t) => t.travel_date && new Date(t.travel_date) >= today);
  const totalBudget = trips.reduce((s, t) => s + parseFloat(t.budget || 0), 0);
  const name = profile?.full_name || user?.email?.split('@')[0] || 'Traveler';

  if (loading) return <LoadingSpinner className="py-20" />;

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="page-title">Welcome back, {name}! 👋</h1>
        <p className="mt-1 text-gray-600">Here&apos;s your travel overview</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Trips', value: trips.length, icon: MapPin, color: 'bg-blue-50 text-travel-blue' },
          { label: 'Upcoming', value: upcoming.length, icon: Calendar, color: 'bg-emerald-50 text-travel-green' },
          { label: 'Total Budget', value: `$${totalBudget.toLocaleString()}`, icon: DollarSign, color: 'bg-blue-50 text-travel-blue' },
          { label: 'Saved Plans', value: trips.filter((t) => t.itinerary).length, icon: Bookmark, color: 'bg-emerald-50 text-travel-green' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card flex items-center gap-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-2xl font-bold">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/create-trip" className="btn-primary"><PlusCircle className="h-5 w-5" /> Create Trip</Link>
        <Link to="/saved-trips" className="btn-secondary"><Bookmark className="h-5 w-5" /> Saved Trips</Link>
        <Link to="/expenses" className="btn-green"><Wallet className="h-5 w-5" /> Expense Tracker</Link>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900">Recent Trips</h2>
        {trips.length === 0 ? (
          <div className="card mt-4 text-center py-12">
            <MapPin className="mx-auto h-12 w-12 text-gray-300" />
            <p className="mt-4 text-gray-500">No trips yet. Create your first adventure!</p>
            <Link to="/create-trip" className="btn-primary mt-4 inline-flex">Create Trip</Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {trips.slice(0, 4).map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
