import { Link } from 'react-router-dom';
import {
  Plane, Sparkles, Cloud, MapPin, Hotel, Wallet, ArrowRight,
  CheckCircle, Zap, Shield,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  { icon: Sparkles, title: 'AI Itinerary', desc: 'Day-by-day plans with morning, afternoon & evening activities' },
  { icon: Cloud, title: 'Live Weather', desc: 'Real-time weather with smart travel suggestions' },
  { icon: MapPin, title: 'Nearby Places', desc: 'Discover top attractions, ratings & distances' },
  { icon: Hotel, title: 'Hotel Picks', desc: 'Budget-friendly hotel recommendations' },
  { icon: Wallet, title: 'Expense Tracker', desc: 'Track spending with charts & budget alerts' },
  { icon: Shield, title: 'Secure & Private', desc: 'Supabase auth with row-level security' },
];

const steps = [
  { num: '01', title: 'Create Account', desc: 'Sign up free with email' },
  { num: '02', title: 'Plan Your Trip', desc: 'Enter destination, budget & interests' },
  { num: '03', title: 'Get AI Itinerary', desc: 'Receive personalized day-wise plan' },
  { num: '04', title: 'Travel Smart', desc: 'Track weather, places & expenses' },
];

const benefits = [
  'Save hours of manual planning',
  'Stay within budget with expense tracking',
  'Personalized for solo, family, friends or couple trips',
  'Works on mobile, tablet & desktop',
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-hero-gradient">
      <Navbar variant="landing" />

      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-slide-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-travel-mint px-4 py-1.5 text-sm font-semibold text-emerald-700">
                <Zap className="h-4 w-4" /> AI-Powered Travel Planning
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Plan Your Dream Trip with{' '}
                <span className="bg-travel-gradient bg-clip-text text-transparent">Smart Travel Planner</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600">
                Automatically generate itineraries, check weather, find nearby places,
                get hotel suggestions, and track expenses — all in one beautiful app.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/signup" className="btn-primary">
                  Start Planning Free <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/login" className="btn-secondary">Sign In</Link>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <div className="animate-float rounded-3xl bg-travel-gradient p-8 shadow-2xl shadow-blue-500/30">
                <div className="rounded-2xl bg-white/95 p-6 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <Plane className="h-8 w-8 text-travel-blue" />
                    <div>
                      <p className="font-bold text-gray-900">Paris, France</p>
                      <p className="text-sm text-gray-500">5 days · $2,500 budget</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    {['Day 1: Eiffel Tower & Seine Cruise', 'Day 2: Louvre Museum Tour', 'Day 3: Versailles Day Trip'].map((d) => (
                      <div key={d} className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-travel-green" /> {d}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold text-gray-900">Powerful Features</h2>
          <p className="mt-3 text-gray-600">Everything you need for a perfect trip</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card text-left transition hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-travel-gradient">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 font-bold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ num, title, desc }) => (
              <div key={num} className="card">
                <span className="text-3xl font-extrabold text-travel-blue">{num}</span>
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-2 text-sm text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Why Choose Us?</h2>
              <ul className="mt-6 space-y-4">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-travel-green" />
                    <span className="text-gray-700">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-travel-gradient p-8 text-white">
              <h3 className="text-2xl font-bold">Ready to explore?</h3>
              <p className="mt-3 text-blue-100">Join thousands of smart travelers planning better trips.</p>
              <Link to="/signup" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-travel-blue shadow-lg hover:bg-gray-50">
                Get Started Now <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
