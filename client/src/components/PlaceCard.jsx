import { MapPin, Star } from 'lucide-react';

export default function PlaceCard({ place }) {
  return (
    <div className="card transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold text-gray-900 line-clamp-2">{place.name}</h3>
        <span className="shrink-0 rounded-lg bg-blue-50 px-2 py-1 text-xs font-medium text-travel-blue">
          {place.category}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-1 text-amber-500">
        <Star className="h-4 w-4 fill-current" />
        <span className="text-sm font-semibold">{place.rating}</span>
      </div>
      <p className="mt-2 text-sm text-gray-600 line-clamp-2">{place.description}</p>
      {place.distance && (
        <p className="mt-3 flex items-center gap-1 text-sm text-travel-green">
          <MapPin className="h-4 w-4" /> {place.distance} away
        </p>
      )}
    </div>
  );
}
