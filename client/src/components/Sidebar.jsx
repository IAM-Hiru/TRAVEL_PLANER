import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, PlusCircle, Cloud, MapPin, Hotel,
  Wallet, Bookmark, User, Sparkles,
} from 'lucide-react';

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/create-trip', icon: PlusCircle, label: 'Create Trip' },
  { to: '/saved-trips', icon: Bookmark, label: 'Saved Trips' },
  { to: '/itinerary', icon: Sparkles, label: 'AI Itinerary' },
  { to: '/weather', icon: Cloud, label: 'Weather' },
  { to: '/places', icon: MapPin, label: 'Nearby Places' },
  { to: '/hotels', icon: Hotel, label: 'Hotels' },
  { to: '/expenses', icon: Wallet, label: 'Expenses' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar({ onNavigate }) {
  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-24 space-y-1 rounded-2xl border border-gray-100 bg-white p-4 shadow-lg">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Menu</p>
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-travel-blue text-white shadow-md'
                  : 'text-gray-600 hover:bg-blue-50 hover:text-travel-blue'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

export function MobileSidebar({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute left-0 top-0 h-full w-72 bg-white p-4 shadow-xl">
        <Sidebar onNavigate={onClose} />
      </div>
    </div>
  );
}
