import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseChart from '../components/ExpenseChart';

export default function ExpenseTracker() {
  const [searchParams] = useSearchParams();
  const { getToken } = useAuth();
  const [trips, setTrips] = useState([]);
  const [tripId, setTripId] = useState(searchParams.get('tripId') || '');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.trips.list(getToken()).then(({ trips: t }) => {
      setTrips(t || []);
      if (!tripId && t?.length) setTripId(t[0].id);
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (tripId) loadExpenses();
  }, [tripId]);

  async function loadExpenses() {
    try {
      const res = await api.expenses.list(getToken(), tripId);
      setData(res);
    } catch {
      toast.error('Failed to load expenses');
    }
  }

  async function handleAdd(expense) {
    setSubmitting(true);
    try {
      await api.expenses.add(getToken(), { ...expense, trip_id: tripId });
      toast.success('Expense added');
      loadExpenses();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    try {
      await api.expenses.delete(getToken(), id);
      toast.success('Expense removed');
      loadExpenses();
    } catch {
      toast.error('Failed to delete');
    }
  }

  if (loading) return <LoadingSpinner className="py-20" />;

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="page-title">Expense Tracker</h1>
        <p className="mt-1 text-gray-600">Track spending and stay within budget</p>
      </div>

      <div className="card max-w-md">
        <label className="label">Select Trip</label>
        <select className="input-field" value={tripId} onChange={(e) => setTripId(e.target.value)}>
          <option value="">Choose a trip</option>
          {trips.map((t) => (
            <option key={t.id} value={t.id}>{t.destination} — ${t.budget}</option>
          ))}
        </select>
      </div>

      {!tripId ? (
        <div className="card text-center py-12 text-gray-400">Select a trip to track expenses</div>
      ) : (
        <>
          {data?.overBudget && (
            <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              <p className="font-medium">Warning: Expenses exceed your trip budget!</p>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card text-center">
              <p className="text-sm text-gray-500">Total Spent</p>
              <p className="text-2xl font-bold text-red-600">${data?.total?.toFixed(2) || '0.00'}</p>
            </div>
            <div className="card text-center">
              <p className="text-sm text-gray-500">Budget</p>
              <p className="text-2xl font-bold text-travel-blue">${data?.budget?.toLocaleString()}</p>
            </div>
            <div className="card text-center">
              <p className="text-sm text-gray-500">Remaining</p>
              <p className={`text-2xl font-bold ${(data?.remaining ?? 0) < 0 ? 'text-red-600' : 'text-travel-green'}`}>
                ${data?.remaining?.toFixed(2) || '0.00'}
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ExpenseForm onSubmit={handleAdd} loading={submitting} />
            <ExpenseChart expenses={data?.expenses || []} />
          </div>

          <div className="card">
            <h3 className="font-bold">Recent Expenses</h3>
            {!data?.expenses?.length ? (
              <p className="mt-4 text-center text-gray-400 py-8">No expenses recorded yet</p>
            ) : (
              <ul className="mt-4 divide-y">
                {data.expenses.map((e) => (
                  <li key={e.id} className="flex items-center justify-between py-3">
                    <div>
                      <span className="rounded-lg bg-blue-50 px-2 py-0.5 text-xs font-medium text-travel-blue">{e.category}</span>
                      <p className="mt-1 font-semibold">${parseFloat(e.amount).toFixed(2)}</p>
                      {e.note && <p className="text-sm text-gray-500">{e.note}</p>}
                    </div>
                    <button onClick={() => handleDelete(e.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
