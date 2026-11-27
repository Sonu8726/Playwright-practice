import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CoreBasicsPage from './pages/CoreBasicsPage';
import FormsGesturesPage from './pages/FormsGesturesPage';
import AlertsFramesPage from './pages/AlertsFramesPage';
import WaitsSyncPage from './pages/WaitsSyncPage';
import NetworkApiPage from './pages/NetworkApiPage';
import AuthStatePage from './pages/AuthStatePage';
import AdvancedVisualPage from './pages/AdvancedVisualPage';
import ExtendedLabPage from './pages/ExtendedLabPage';

export default function App() {
  return (
    <div>
      <nav id="main-nav" className="navbar" aria-label="Main Navigation" data-testid="main-nav">
        <NavLink id="nav-home" name="nav-home" to="/" end aria-label="Home" data-testid="nav-home">Home</NavLink>
        <NavLink id="nav-core-basics" name="nav-core-basics" to="/core-basics" aria-label="1. Core Basics" data-testid="nav-core-basics">1. Core Basics</NavLink>
        <NavLink id="nav-forms-gestures" name="nav-forms-gestures" to="/forms-gestures" aria-label="2. Forms & Gestures" data-testid="nav-forms-gestures">2. Forms & Gestures</NavLink>
        <NavLink id="nav-alerts-frames" name="nav-alerts-frames" to="/alerts-frames" aria-label="3. Alerts & Iframes" data-testid="nav-alerts-frames">3. Alerts & Iframes</NavLink>
        <NavLink id="nav-waits-sync" name="nav-waits-sync" to="/waits-sync" aria-label="4. Waits & Sync" data-testid="nav-waits-sync">4. Waits & Sync</NavLink>
        <NavLink id="nav-network-api" name="nav-network-api" to="/network-api" aria-label="5. Network & API" data-testid="nav-network-api">5. Network & API</NavLink>
        <NavLink id="nav-auth-state" name="nav-auth-state" to="/auth-state" aria-label="6. Auth & State" data-testid="nav-auth-state">6. Auth & State</NavLink>
        <NavLink id="nav-advanced-visual" name="nav-advanced-visual" to="/advanced-visual" aria-label="7. Advanced & Visual" data-testid="nav-advanced-visual">7. Advanced & Visual</NavLink>
        <NavLink id="nav-extended-lab" name="nav-extended-lab" to="/extended-lab" aria-label="8. Extended Lab" data-testid="nav-extended-lab">8. Extended Lab</NavLink>
      </nav>
      <main id="main-content" className="container" data-testid="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/core-basics" element={<CoreBasicsPage />} />
          <Route path="/forms-gestures" element={<FormsGesturesPage />} />
          <Route path="/alerts-frames" element={<AlertsFramesPage />} />
          <Route path="/waits-sync" element={<WaitsSyncPage />} />
          <Route path="/network-api" element={<NetworkApiPage />} />
          <Route path="/auth-state" element={<AuthStatePage />} />
          <Route path="/advanced-visual" element={<AdvancedVisualPage />} />
          <Route path="/extended-lab" element={<ExtendedLabPage />} />
        </Routes>
      </main>
    </div>
  );
}
