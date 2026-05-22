import { Star, MapPin, DollarSign } from 'lucide-react';

export default function HotelCard({ hotel }) {
  return (
    <div className="card transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <h3 className="font-bold text-gray-900">{hotel.name}</h3>
        {hotel.budgetFriendly && (
          <span className="rounded-full bg-travel-mint px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            Budget Friendly
          </span>
        )}
      </div>
      <div className="mt-3 flex items-center gap-1 text-amber-500">
        <Star className="h-4 w-4 fill-current" />
        <span className="font-semibold text-gray-800">{hotel.rating}</span>
        <span className="text-sm text-gray-400">/ 5</span>
      </div>
      <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
        <MapPin className="h-4 w-4" /> {hotel.location}
      </p>
      <p className="mt-3 flex items-center gap-1 font-semibold text-travel-blue">
        <DollarSign className="h-4 w-4" /> {hotel.priceRange}
      </p>
    </div>
  );
}
