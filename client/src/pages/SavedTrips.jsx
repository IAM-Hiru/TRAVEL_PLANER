import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';
import TripCard from '../components/TripCard';

export default function SavedTrips() {
  const { getToken } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => { loadTrips(); }, []);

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

  async function handleDelete(id) {
    if (!confirm('Delete this trip?')) return;
    try {
      await api.trips.delete(getToken(), id);
      toast.success('Trip deleted');
      setTrips((t) => t.filter((x) => x.id !== id));
    } catch {
      toast.error('Failed to delete');
    }
  }

  function startEdit(trip) {
    setEditing(trip.id);
    setEditForm({
      destination: trip.destination,
      starting_location: trip.starting_location || '',
      days: trip.days,
      budget: trip.budget,
      travelers: trip.travelers,
      travel_date: trip.travel_date || '',
    });
  }

  async function saveEdit(id) {
    try {
      await api.trips.update(getToken(), id, editForm);
      toast.success('Trip updated');
      setEditing(null);
      loadTrips();
    } catch {
      toast.error('Failed to update');
    }
  }

  if (loading) return <LoadingSpinner className="py-20" />;

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="page-title">Saved Trips</h1>
        <p className="mt-1 text-gray-600">View, edit, or delete your saved travel plans</p>
      </div>

      {trips.length === 0 ? (
        <div className="card text-center py-16 text-gray-400">No saved trips yet</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {trips.map((trip) =>
            editing === trip.id ? (
              <div key={trip.id} className="card space-y-3">
                <input className="input-field" value={editForm.destination} onChange={(e) => setEditForm({ ...editForm, destination: e.target.value })} />
                <input className="input-field" value={editForm.starting_location} onChange={(e) => setEditForm({ ...editForm, starting_location: e.target.value })} placeholder="Starting location" />
                <div className="grid grid-cols-2 gap-2">
                  <input type="number" className="input-field" value={editForm.days} onChange={(e) => setEditForm({ ...editForm, days: parseInt(e.target.value) })} />
                  <input type="number" className="input-field" value={editForm.budget} onChange={(e) => setEditForm({ ...editForm, budget: e.target.value })} />
                </div>
                <input type="date" className="input-field" value={editForm.travel_date} onChange={(e) => setEditForm({ ...editForm, travel_date: e.target.value })} />
                <div className="flex gap-2">
                  <button onClick={() => saveEdit(trip.id)} className="btn-primary flex-1 text-sm py-2">Save</button>
                  <button onClick={() => setEditing(null)} className="btn-secondary flex-1 text-sm py-2">Cancel</button>
                </div>
              </div>
            ) : (
              <TripCard key={trip.id} trip={trip} onDelete={handleDelete} onEdit={startEdit} />
            )
          )}
        </div>
      )}
    </div>
  );
}
