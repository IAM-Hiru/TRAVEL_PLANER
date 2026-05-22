import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';
import HotelCard from '../components/HotelCard';

export default function Hotels() {
  const { getToken } = useAuth();
  const [destination, setDestination] = useState('');
  const [budget, setBudget] = useState('');
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    api.trips.list(getToken()).then(({ trips: t }) => {
      setTrips(t || []);
      if (t?.length) {
        setDestination(t[0].destination);
        setBudget(t[0].budget);
      }
    }).catch(() => {});
  }, []);

  const search = async (dest, bud) => {
    const d = dest || destination;
    if (!d.trim()) {
      toast.error('Enter a destination');
      return;
    }
    setLoading(true);
    try {
      const { hotels: h } = await api.places.hotels(getToken(), d, bud || budget);
      setHotels(h || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load hotels');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="page-title">Hotel Suggestions</h1>
        <p className="mt-1 text-gray-600">Find the best stays for your budget</p>
      </div>

      <div className="card flex flex-wrap gap-2">
        <input className="input-field min-w-[180px] flex-1" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Destination" />
        <input type="number" className="input-field w-32" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="Budget $" />
        <button onClick={() => search()} className="btn-primary" disabled={loading}>
          {loading ? <LoadingSpinner size="sm" /> : <><Search className="h-5 w-5" /> Search</>}
        </button>
      </div>

      {loading && <LoadingSpinner className="py-12" />}
      {!loading && hotels.length === 0 && (
        <div className="card text-center py-16 text-gray-400">Search for hotel recommendations</div>
      )}
      {!loading && hotels.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((h) => <HotelCard key={h.name} hotel={h} />)}
        </div>
      )}
    </div>
  );
}
