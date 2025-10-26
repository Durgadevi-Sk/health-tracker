import React from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function HealthChart({ entries }) {
  const labels = entries.map(e => e.date);
  const steps = entries.map(e => e.steps);
  const calories = entries.map(e => e.calories);
  const sleep = entries.map(e => e.sleepHours);

  const data = {
    labels,
    datasets: [
      { label: 'Steps', data: steps, borderWidth: 2, borderColor: '#36a2eb', fill: false },
      { label: 'Calories', data: calories, borderWidth: 2, borderColor: '#ff6384', fill: false },
      { label: 'Sleep (hrs)', data: sleep, borderWidth: 2, borderColor: '#4bc0c0', fill: false }
    ]
  };

  const options = {
    responsive: true,
    plugins: { legend: { position: 'top' }, title: { display: false } },
    scales: { y: { beginAtZero: true } }
  };

  return (
    <div style={{ height: 300 }}>
      <Line data={data} options={options} />
    </div>
  );
}
