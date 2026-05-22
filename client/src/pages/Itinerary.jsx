import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sun, Sunset, Moon, Utensils, Bus, Shield, Lightbulb } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Itinerary() {
  const [searchParams] = useSearchParams();
  const tripId = searchParams.get('tripId');
  const { getToken } = useAuth();
  const [trip, setTrip] = useState(null);
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (tripId) {
      loadTrip();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tripId]);

  async function loadTrip() {
    try {
      const { trip: t } = await api.trips.get(getToken(), tripId);
      setTrip(t);
      setItinerary(t.itinerary);
    } catch {
      toast.error('Failed to load itinerary');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <LoadingSpinner className="py-20" />;

  if (!itinerary) {
    return (
      <div className="card text-center py-16">
        <p className="text-gray-500">No itinerary found. Create a trip to generate one.</p>
      </div>
    );
  }

  const slots = [
    { key: 'morning', icon: Sun, label: 'Morning', color: 'bg-amber-50 border-amber-200' },
    { key: 'afternoon', icon: Sunset, label: 'Afternoon', color: 'bg-orange-50 border-orange-200' },
    { key: 'evening', icon: Moon, label: 'Evening', color: 'bg-indigo-50 border-indigo-200' },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="page-title">AI Itinerary</h1>
        <p className="mt-1 text-gray-600">
          {itinerary.destination || trip?.destination} · {itinerary.totalDays} days · Est. ${itinerary.totalEstimatedCost?.toLocaleString()}
        </p>
      </div>

      {itinerary.days?.map((day) => (
        <div key={day.day} className="card">
          <div className="flex items-center justify-between border-b pb-4">
            <h2 className="text-xl font-bold text-travel-blue">{day.title || `Day ${day.day}`}</h2>
            <span className="rounded-full bg-travel-mint px-3 py-1 text-sm font-semibold text-emerald-700">
              ~${day.estimatedCost}/day
            </span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {slots.map(({ key, icon: Icon, label, color }) => {
              const slot = day[key];
              if (!slot) return null;
              return (
                <div key={key} className={`rounded-xl border p-4 ${color}`}>
                  <div className="flex items-center gap-2 font-semibold">
                    <Icon className="h-5 w-5" /> {label}
                  </div>
                  <p className="mt-2 text-xs text-gray-500">{slot.time}</p>
                  <p className="mt-1 font-medium">{slot.activity}</p>
                  {slot.tip && <p className="mt-2 text-xs text-gray-600">💡 {slot.tip}</p>}
                </div>
              );
            })}
          </div>
          {day.food?.length > 0 && (
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50 p-3">
              <Utensils className="h-5 w-5 shrink-0 text-travel-green" />
              <div>
                <p className="text-sm font-semibold">Food Suggestions</p>
                <p className="text-sm text-gray-600">{day.food.join(' · ')}</p>
              </div>
            </div>
          )}
          {day.transport?.length > 0 && (
            <div className="mt-2 flex items-start gap-2 rounded-xl bg-blue-50 p-3">
              <Bus className="h-5 w-5 shrink-0 text-travel-blue" />
              <div>
                <p className="text-sm font-semibold">Transport</p>
                <p className="text-sm text-gray-600">{day.transport.join(' · ')}</p>
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="grid gap-4 md:grid-cols-2">
        {itinerary.safetyTips?.length > 0 && (
          <div className="card">
            <h3 className="flex items-center gap-2 font-bold"><Shield className="h-5 w-5 text-travel-blue" /> Safety Tips</h3>
            <ul className="mt-3 space-y-2">
              {itinerary.safetyTips.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-gray-600"><span className="text-travel-green">•</span>{t}</li>
              ))}
            </ul>
          </div>
        )}
        {itinerary.budgetFriendlyTips?.length > 0 && (
          <div className="card">
            <h3 className="flex items-center gap-2 font-bold"><Lightbulb className="h-5 w-5 text-amber-500" /> Budget Tips</h3>
            <ul className="mt-3 space-y-2">
              {itinerary.budgetFriendlyTips.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-gray-600"><span className="text-travel-green">•</span>{t}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
