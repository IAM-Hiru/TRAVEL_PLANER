import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, DollarSign, Trash2, Edit } from 'lucide-react';

export default function TripCard({ trip, onDelete, onEdit }) {
  const date = trip.travel_date
    ? new Date(trip.travel_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'Date TBD';

  return (
    <div className="card group transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{trip.destination}</h3>
          {trip.starting_location && (
            <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="h-3.5 w-3.5" /> From {trip.starting_location}
            </p>
          )}
        </div>
        <span className="rounded-full bg-travel-mint px-3 py-1 text-xs font-semibold text-emerald-700">
          {trip.travel_type || 'Solo'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
        <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-travel-blue" /> {date}</span>
        <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-travel-blue" /> {trip.travelers} travelers</span>
        <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-travel-green" /> {trip.days} days</span>
        <span className="flex items-center gap-1.5"><DollarSign className="h-4 w-4 text-travel-green" /> ${Number(trip.budget).toLocaleString()}</span>
      </div>

      {trip.interests?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {trip.interests.map((i) => (
            <span key={i} className="rounded-lg bg-blue-50 px-2 py-0.5 text-xs text-travel-blue">{i}</span>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
        <Link to={`/itinerary?tripId=${trip.id}`} className="btn-primary py-2 text-xs">View Itinerary</Link>
        <Link to={`/expenses?tripId=${trip.id}`} className="btn-secondary py-2 text-xs">Expenses</Link>
        {onEdit && (
          <button onClick={() => onEdit(trip)} className="rounded-xl border px-3 py-2 text-xs text-gray-600 hover:bg-gray-50">
            <Edit className="h-3.5 w-3.5" />
          </button>
        )}
        {onDelete && (
          <button onClick={() => onDelete(trip.id)} className="rounded-xl border border-red-200 px-3 py-2 text-xs text-red-600 hover:bg-red-50">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
