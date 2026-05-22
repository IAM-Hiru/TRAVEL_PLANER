import { Link } from 'react-router-dom';
import { Plane, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-travel-gradient">
                <Plane className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-white">Smart Travel Planner</span>
            </div>
            <p className="mt-3 text-sm text-gray-400">
              AI-powered travel planning for students and travelers. Plan smarter, travel better.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/" className="hover:text-travel-green">Home</Link></li>
              <li><Link to="/login" className="hover:text-travel-green">Login</Link></li>
              <li><Link to="/signup" className="hover:text-travel-green">Sign Up</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Project</h4>
            <p className="mt-3 text-sm text-gray-400">Major Project — MERN-style Stack with Supabase</p>
            <div className="mt-3 flex gap-3">
              <Github className="h-5 w-5 hover:text-white cursor-pointer" />
              <Mail className="h-5 w-5 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Smart Travel Planner. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
