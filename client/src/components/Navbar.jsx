import { Link, useNavigate } from 'react-router-dom';
import { Plane, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ variant = 'landing' }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const isLanding = variant === 'landing';

  return (
    <nav className={`sticky top-0 z-50 ${isLanding ? 'bg-white/80 backdrop-blur-md' : 'bg-white shadow-sm'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-travel-gradient">
            <Plane className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-travel-blue">Smart Travel Planner</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {isLanding ? (
            <>
              <a href="#features" className="text-gray-600 hover:text-travel-blue">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-travel-blue">How it Works</a>
              <a href="#benefits" className="text-gray-600 hover:text-travel-blue">Benefits</a>
            </>
          ) : null}
          {user ? (
            <>
              <Link to="/dashboard" className="text-gray-600 hover:text-travel-blue">Dashboard</Link>
              <button onClick={handleLogout} className="flex items-center gap-1 text-gray-600 hover:text-red-600">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-travel-blue">Login</Link>
              <Link to="/signup" className="btn-primary py-2 text-sm">Get Started</Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t bg-white px-4 py-4 md:hidden">
          {isLanding && (
            <>
              <a href="#features" className="block py-2" onClick={() => setOpen(false)}>Features</a>
              <a href="#how-it-works" className="block py-2" onClick={() => setOpen(false)}>How it Works</a>
            </>
          )}
          {user ? (
            <>
              <Link to="/dashboard" className="block py-2" onClick={() => setOpen(false)}>Dashboard</Link>
              <button onClick={handleLogout} className="block py-2 text-red-600">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block py-2" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/signup" className="btn-primary mt-2 block text-center" onClick={() => setOpen(false)}>Get Started</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
