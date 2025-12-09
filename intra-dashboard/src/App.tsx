import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Planning } from './components/Planning';
import { Tickets } from './components/Tickets';
import { Modules } from './components/Modules';
import { Walls } from './components/Walls';
import { Tools } from './components/Tools';

export default function App() {
  const [currentPage, setCurrentPage] = useState('Dashboard');

  const navItems = ['Dashboard', 'Planning', 'Tickets', 'Modules', 'Walls', 'Tools'];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--intra-bg-page)', color: 'var(--intra-text-main)' }}>
      {/* Top Bar */}
      <header className="intra-topbar">
        <div className="intra-topbar-left">
          <div className="intra-logo">Intra</div>
          <input className="intra-topbar-search" placeholder="Search" />
        </div>
        <div className="intra-topbar-actions">
          <div className="intra-badge">Notifications</div>
          <div className="intra-avatar-sm" aria-hidden />
        </div>
      </header>

      <div className="intra-mobile-nav">
        <label htmlFor="mobile-nav-select">Navigate</label>
        <select
          id="mobile-nav-select"
          value={currentPage}
          onChange={(event) => setCurrentPage(event.target.value)}
        >
          {navItems.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Main Layout */}
      <div className="intra-layout">
        {/* Left Sidebar */}
        <aside className="intra-sidebar">
          <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '16px' }}>Navigation</div>
          <ul className="flex flex-col gap-1.5" style={{ listStyle: 'none' }}>
            {navItems.map((item) => (
              <li
                key={item}
                className={`intra-nav-item ${currentPage === item ? 'intra-nav-item--active' : ''}`}
                onClick={() => setCurrentPage(item)}
                style={{ cursor: 'pointer' }}
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="intra-content">
          {currentPage === 'Dashboard' && <Dashboard />}
          {currentPage === 'Planning' && <Planning />}
          {currentPage === 'Tickets' && <Tickets />}
          {currentPage === 'Modules' && <Modules />}
          {currentPage === 'Walls' && <Walls />}
          {currentPage === 'Tools' && <Tools />}
        </main>

        {/* Right Sidebar */}
        <aside className="intra-rightbar">
          <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>Current activities</div>

          <div className="intra-card">
            <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>PRO-INTG</div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)' }}>
              Project
            </div>
            <button
              type="button"
              className="intra-link"
              style={{ fontSize: '13px', color: 'var(--intra-primary)' }}
            >
              Atelier entretien partenaire 2
            </button>
            <div style={{ marginTop: '8px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)' }}>
              Courses
            </div>
            <div style={{ color: 'var(--intra-text-muted)', fontSize: '12px' }}>
              Box employabilité · CV · Lettre de motivation · Annonces…
            </div>
          </div>

          <div className="intra-card" style={{ marginTop: '12px' }}>
            <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>ETN-NEURO</div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)' }}>
              Project
            </div>
            <button
              type="button"
              className="intra-link"
              style={{ fontSize: '13px', color: 'var(--intra-primary)' }}
            >
              Exercices workshop UXUI
            </button>
            <div style={{ marginTop: '8px' }}>
              <span className="intra-tag intra-tag--soft-warning">Defense slots available</span>
            </div>
          </div>

          <div className="intra-card" style={{ marginTop: '12px' }}>
            <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>ETN-INFO</div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)' }}>
              Project
            </div>
            <button
              type="button"
              className="intra-link"
              style={{ fontSize: '13px', color: 'var(--intra-primary)' }}
            >
              Mêlée
            </button>
            <div style={{ marginTop: '8px' }}>
              <span className="intra-tag intra-tag--warning">Due Saturday 17 January 2026</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
