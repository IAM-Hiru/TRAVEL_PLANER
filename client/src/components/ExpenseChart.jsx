import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#6b7280'];

export default function ExpenseChart({ expenses }) {
  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + parseFloat(e.amount);
    return acc;
  }, {});

  const labels = Object.keys(byCategory);
  const values = Object.values(byCategory);

  if (labels.length === 0) {
    return (
      <div className="card flex h-64 items-center justify-center text-gray-400">
        No expenses yet. Add your first expense to see the chart.
      </div>
    );
  }

  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: COLORS.slice(0, labels.length),
      borderWidth: 0,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  return (
    <div className="card">
      <h3 className="font-bold text-gray-900">Expense by Category</h3>
      <div className="mt-4 h-64">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}
