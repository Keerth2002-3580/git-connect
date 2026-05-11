import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import JobBoard from './pages/JobBoard'
import PartnersPage from './pages/PartnersPage'
import './index.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/jobs" element={<JobBoard />} />
        <Route path="/partners" element={<PartnersPage />} />
      </Routes>
    </Router>
  )
}

export default App
