import React, { useState } from 'react';
import './index.css';
import { Command, LayoutDashboard, Map as MapIcon, ShieldAlert, LogOut } from 'lucide-react';
import Overview from './components/Overview';
import GlobalMap from './components/GlobalMap';
import CCTVMonitor from './components/CCTVMonitor';
import InventoryTracker from './components/InventoryTracker';

function App() {
  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* Sidebar Command Center */}
      <nav style={{ 
        width: '70px', height: '100vh', 
        backgroundColor: 'rgba(5, 5, 5, 0.9)', 
        borderRight: '1px solid var(--border-color)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.5rem 0',
        justifyContent: 'space-between', zIndex: 50
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          <div style={{ padding: '0.5rem', borderBottom: '2px solid var(--brand-cyan)' }}>
            <Command size={28} color="var(--brand-cyan)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
            <LayoutDashboard size={24} className="text-muted cursor-pointer transition-all hover:text-cyan-400" color="var(--brand-cyan)" />
            <MapIcon size={24} className="text-muted cursor-pointer transition-all hover:text-cyan-400" color="var(--text-muted)" />
            <ShieldAlert size={24} className="text-muted cursor-pointer transition-all hover:text-red-400" color="var(--text-muted)" />
          </div>
        </div>
        <LogOut size={24} className="text-muted cursor-pointer transition-all hover:text-red-400" color="var(--text-muted)" />
      </nav>

      {/* Main Grid Topology - Dense Dashboard view */}
      <main style={{ flex: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowY: 'auto' }}>
        
        {/* Header */}
        <header className="flex-between">
          <div>
            <h1 className="mono-text" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)', letterSpacing: '1px' }}>
              TACTICAL DASHBOARD
            </h1>
            <p className="mono-text" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              SYSTEM STATUS: <span className="status-indicator green"></span> <span style={{ color: 'var(--accent-green)' }}>NOMINAL</span> | LOCATION: HQ WING
            </p>
          </div>
          <div className="mono-text" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', backgroundColor: 'rgba(0,0,0,0.3)' }}>
            {new Date().toISOString().split('T')[0]} {new Date().toLocaleTimeString()}
          </div>
        </header>

        {/* Dense Grid Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gridTemplateRows: '500px 350px', gap: '1.5rem', flex: 1 }}>
          
          {/* Top Left: Main Global Map (Largest) */}
          <div style={{ gridColumn: '1 / 2', gridRow: '1 / 2' }}>
            <GlobalMap />
          </div>

          {/* Top Right: CCTV Feeds */}
          <div style={{ gridColumn: '2 / 3', gridRow: '1 / 2' }}>
            <CCTVMonitor />
          </div>

          {/* Bottom Left: Global Active Requests & Metrics */}
          <div style={{ gridColumn: '1 / 2', gridRow: '2 / 3' }}>
            <Overview />
          </div>

          {/* Bottom Right: Inventory Database */}
          <div style={{ gridColumn: '2 / 3', gridRow: '2 / 3' }}>
            <InventoryTracker />
          </div>

        </div>

      </main>

    </div>
  );
}

export default App;
