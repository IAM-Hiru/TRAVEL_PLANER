import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';
import WeatherCard from '../components/WeatherCard';

export default function Weather() {
  const { getToken } = useAuth();
  const [destination, setDestination] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    api.trips.list(getToken()).then(({ trips: t }) => setTrips(t || [])).catch(() => {});
  }, []);

  const fetchWeather = async (dest) => {
    const d = dest || destination;
    if (!d.trim()) {
      toast.error('Enter a destination');
      return;
    }
    setLoading(true);
    try {
      const { weather: w } = await api.weather.get(getToken(), d);
      setWeather(w);
    } catch (err) {
      toast.error(err.message || 'Failed to fetch weather');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="page-title">Weather Forecast</h1>
        <p className="mt-1 text-gray-600">Check weather conditions for your destination</p>
      </div>

      <div className="card max-w-xl">
        <div className="flex gap-2">
          <input
            className="input-field flex-1"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter destination city..."
            onKeyDown={(e) => e.key === 'Enter' && fetchWeather()}
          />
          <button onClick={() => fetchWeather()} className="btn-primary" disabled={loading}>
            {loading ? <LoadingSpinner size="sm" /> : <Search className="h-5 w-5" />}
          </button>
        </div>
        {trips.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="text-sm text-gray-500">Quick select:</span>
            {[...new Set(trips.map((t) => t.destination))].slice(0, 5).map((d) => (
              <button
                key={d}
                onClick={() => { setDestination(d); fetchWeather(d); }}
                className="rounded-lg bg-blue-50 px-3 py-1 text-sm text-travel-blue hover:bg-blue-100"
              >
                {d}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && !weather && <LoadingSpinner className="py-12" />}
      {weather && <WeatherCard weather={weather} />}
      {!loading && !weather && (
        <div className="card text-center py-16 text-gray-400">
          Search for a destination to see weather details
        </div>
      )}
    </div>
  );
}
