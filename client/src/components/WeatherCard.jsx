import { Thermometer, Droplets, Wind, Sun, Cloud } from 'lucide-react';

const iconMap = {
  Clear: Sun,
  Clouds: Cloud,
  Rain: Droplets,
  Thunderstorm: Droplets,
};

export default function WeatherCard({ weather }) {
  if (!weather) return null;
  const Icon = iconMap[weather.condition] || Sun;

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{weather.destination}</h3>
          <p className="capitalize text-gray-500">{weather.description || weather.condition}</p>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-travel-gradient text-white">
          <Icon className="h-8 w-8" />
        </div>
      </div>

      <div className="mt-6 flex items-end gap-2">
        <span className="text-5xl font-bold text-travel-blue">{weather.temperature}°</span>
        <span className="mb-2 text-gray-500">C</span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-xl bg-blue-50 p-3 text-center">
          <Thermometer className="mx-auto h-5 w-5 text-travel-blue" />
          <p className="mt-1 text-xs text-gray-500">Feels like</p>
          <p className="font-semibold">{weather.feelsLike}°C</p>
        </div>
        <div className="rounded-xl bg-emerald-50 p-3 text-center">
          <Droplets className="mx-auto h-5 w-5 text-travel-green" />
          <p className="mt-1 text-xs text-gray-500">Humidity</p>
          <p className="font-semibold">{weather.humidity}%</p>
        </div>
        <div className="rounded-xl bg-blue-50 p-3 text-center">
          <Wind className="mx-auto h-5 w-5 text-travel-blue" />
          <p className="mt-1 text-xs text-gray-500">Wind</p>
          <p className="font-semibold">{weather.windSpeed} km/h</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-travel-mint/50 p-4">
        <p className="text-sm font-medium text-emerald-800">Travel Tip</p>
        <p className="mt-1 text-sm text-gray-700">{weather.travelSuggestion}</p>
      </div>
    </div>
  );
}
