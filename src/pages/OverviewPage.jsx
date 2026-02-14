import React from 'react'
import data from '../data/reportData.json'

export default function OverviewPage() {
  return (
    <div>
      <h1>Overview</h1>
      <p>This demo simulates an API-driven React report exported for offline use.</p>
      <div className="card">
        <h3>Institution</h3>
        <p><strong>Name:</strong> {data.institution}</p>
        <p><strong>Survey Year:</strong> {data.year}</p>
        <p><strong>Respondents:</strong> {data.respondents}</p>
      </div>
      <div className="card">
        <h3>How this demo maps to the job</h3>
        <ul>
          <li>Client-side React routes with sidebar navigation</li>
          <li>Charts rendered from JSON data</li>
          <li>Offline export script creates static HTML snapshots</li>
        </ul>
      </div>
    </div>
  )
}
