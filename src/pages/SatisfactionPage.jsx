import React from 'react'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import data from '../data/reportData.json'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function SatisfactionPage() {
  const labels = data.satisfaction.map(d => d.category)
  const values = data.satisfaction.map(d => d.score)

  const chartData = {
    labels,
    datasets: [{ label: 'Score', data: values }]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Faculty Satisfaction by Category' }
    }
  }

  return (
    <div>
      <h1>Satisfaction</h1>
      <p>Example chart rendered from pre-fetched JSON data.</p>
      <div className="card">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  )
}
