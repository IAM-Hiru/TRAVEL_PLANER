import { useEffect, useState } from 'react';
import { Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';
import PlaceCard from '../components/PlaceCard';

const CATEGORIES = ['', 'Nature', 'Adventure', 'History', 'Food', 'Shopping', 'Relaxation'];

export default function NearbyPlaces() {
  const { getToken } = useAuth();
  const [destination, setDestination] = useState('');
  const [category, setCategory] = useState('');
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    api.trips.list(getToken()).then(({ trips: t }) => setTrips(t || [])).catch(() => {});
  }, []);

  const search = async (dest) => {
    const d = dest || destination;
    if (!d.trim()) {
      toast.error('Enter a destination');
      return;
    }
    setLoading(true);
    try {
      const { places: p } = await api.places.nearby(getToken(), d, category || undefined);
      setPlaces(p || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load places');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="page-title">Nearby Places</h1>
        <p className="mt-1 text-gray-600">Discover tourist attractions near your destination</p>
      </div>

      <div className="card space-y-4">
        <div className="flex flex-wrap gap-2">
          <input
            className="input-field min-w-[200px] flex-1"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Destination..."
          />
          <select className="input-field w-auto" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c || 'All Categories'}</option>
            ))}
          </select>
          <button onClick={() => search()} className="btn-primary" disabled={loading}>
            {loading ? <LoadingSpinner size="sm" /> : <><Search className="h-5 w-5" /> Search</>}
          </button>
        </div>
        {trips.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {[...new Set(trips.map((t) => t.destination))].slice(0, 5).map((d) => (
              <button key={d} onClick={() => { setDestination(d); search(d); }} className="rounded-lg bg-blue-50 px-3 py-1 text-sm text-travel-blue">
                {d}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && <LoadingSpinner className="py-12" />}
      {!loading && places.length === 0 && (
        <div className="card flex flex-col items-center py-16 text-gray-400">
          <Filter className="h-12 w-12" />
          <p className="mt-4">Search to discover nearby attractions</p>
        </div>
      )}
      {!loading && places.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p, i) => <PlaceCard key={`${p.name}-${i}`} place={p} />)}
        </div>
      )}
    </div>
  );
}
