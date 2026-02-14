import React from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'
import OverviewPage from './pages/OverviewPage'
import SatisfactionPage from './pages/SatisfactionPage'
import MethodologyPage from './pages/MethodologyPage'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Institution Report</h2>
      <nav>
        <NavLink to="/" end>Overview</NavLink>
        <NavLink to="/satisfaction">Satisfaction</NavLink>
        <NavLink to="/methodology">Methodology</NavLink>
      </nav>
    </aside>
  )
}

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/satisfaction" element={<SatisfactionPage />} />
          <Route path="/methodology" element={<MethodologyPage />} />
        </Routes>
      </main>
    </div>
  )
}
