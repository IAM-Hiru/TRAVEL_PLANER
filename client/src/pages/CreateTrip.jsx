import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';

const TRAVEL_TYPES = ['Solo', 'Family', 'Friends', 'Couple'];
const INTERESTS = ['Nature', 'Adventure', 'History', 'Food', 'Shopping', 'Relaxation'];

export default function CreateTrip() {
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    destination: '',
    starting_location: '',
    days: 3,
    budget: '',
    travel_type: 'Solo',
    interests: [],
    travel_date: '',
    travelers: 1,
  });

  const toggleInterest = (interest) => {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests.filter((i) => i !== interest)
        : [...f.interests, interest],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.destination || !form.budget || !form.travel_date) {
      toast.error('Please fill required fields');
      return;
    }
    if (form.interests.length === 0) {
      toast.error('Select at least one interest');
      return;
    }

    setLoading(true);
    try {
      const token = getToken();
      const { itinerary } = await api.itinerary.generate(token, form);
      const { trip } = await api.trips.create(token, { ...form, itinerary });
      toast.success('Trip created with AI itinerary!');
      navigate(`/itinerary?tripId=${trip.id}`);
    } catch (err) {
      toast.error(err.message || 'Failed to create trip');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <h1 className="page-title">Create New Trip</h1>
      <p className="mt-1 text-gray-600">Tell us about your dream destination</p>

      <form onSubmit={handleSubmit} className="card mt-6 max-w-2xl space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label">Destination *</label>
            <input className="input-field" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} placeholder="e.g. Paris, France" required />
          </div>
          <div>
            <label className="label">Starting Location</label>
            <input className="input-field" value={form.starting_location} onChange={(e) => setForm({ ...form, starting_location: e.target.value })} placeholder="e.g. New York" />
          </div>
          <div>
            <label className="label">Number of Days *</label>
            <input type="number" min="1" max="30" className="input-field" value={form.days} onChange={(e) => setForm({ ...form, days: parseInt(e.target.value) })} required />
          </div>
          <div>
            <label className="label">Budget ($) *</label>
            <input type="number" min="0" className="input-field" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="2500" required />
          </div>
          <div>
            <label className="label">Travel Date *</label>
            <input type="date" className="input-field" value={form.travel_date} onChange={(e) => setForm({ ...form, travel_date: e.target.value })} required />
          </div>
          <div>
            <label className="label">Number of Travelers</label>
            <input type="number" min="1" className="input-field" value={form.travelers} onChange={(e) => setForm({ ...form, travelers: parseInt(e.target.value) })} />
          </div>
        </div>

        <div>
          <label className="label">Travel Type</label>
          <div className="flex flex-wrap gap-2">
            {TRAVEL_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm({ ...form, travel_type: t })}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  form.travel_type === t ? 'bg-travel-blue text-white' : 'bg-gray-100 text-gray-600 hover:bg-blue-50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label">Interests * (select one or more)</label>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => toggleInterest(i)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  form.interests.includes(i) ? 'bg-travel-green text-white' : 'bg-gray-100 text-gray-600 hover:bg-emerald-50'
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-primary w-full sm:w-auto" disabled={loading}>
          {loading ? <><LoadingSpinner size="sm" /> Generating AI Itinerary...</> : 'Create Trip & Generate Itinerary'}
        </button>
      </form>
    </div>
  );
}
