import { useState } from 'react';

const CATEGORIES = ['Food', 'Travel', 'Hotel', 'Shopping', 'Other'];

export default function ExpenseForm({ onSubmit, loading }) {
  const [form, setForm] = useState({ category: 'Food', amount: '', note: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.amount || parseFloat(form.amount) <= 0) e.amount = 'Enter a valid amount';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, amount: parseFloat(form.amount) });
    setForm({ category: 'Food', amount: '', note: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 className="font-bold text-gray-900">Add Expense</h3>
      <div className="mt-4 space-y-4">
        <div>
          <label className="label">Category</label>
          <select
            className="input-field"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Amount ($)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            className="input-field"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="0.00"
          />
          {errors.amount && <p className="mt-1 text-sm text-red-500">{errors.amount}</p>}
        </div>
        <div>
          <label className="label">Note (optional)</label>
          <input
            className="input-field"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="e.g. Lunch at cafe"
          />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? 'Adding...' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
}
