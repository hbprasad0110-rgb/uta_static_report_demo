import React from 'react'

export default function MethodologyPage() {
  return (
    <div>
      <h1>Methodology</h1>
      <div className="card">
        <p>
          This static demo assumes API data is fetched at build time and embedded
          into the generated pages for offline viewing.
        </p>
        <ol>
          <li>Fetch API data during build.</li>
          <li>Render routes into HTML snapshots.</li>
          <li>Package JS/CSS/assets with relative paths.</li>
          <li>Deliver Sitecore-friendly folder structure.</li>
        </ol>
      </div>
    </div>
  )
}
