import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import TicketDetail from './components/TicketDetail';
import { emergencies } from './data/mockData';
import { ShieldCheck, LogOut, Settings, BellRing } from 'lucide-react';
import './index.css';

function App() {
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  
  const selectedTicket = emergencies.find(t => t.id === selectedTicketId) || null;

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* Sidebar Navigation */}
      <nav className="glass-panel" style={{ 
        width: '80px', height: 'calc(100vh - 2rem)', margin: '1rem', 
        display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem 0',
        justifyContent: 'space-between', zIndex: 50
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(59, 130, 246, 0.2)', borderRadius: '12px', border: '1px solid var(--accent-blue)' }}>
            <ShieldCheck size={28} color="#3b82f6" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
            <BellRing size={24} className="text-muted cursor-pointer transition-all hover:text-blue-400" />
            <Settings size={24} className="text-muted cursor-pointer transition-all hover:text-blue-400" />
          </div>
        </div>
        <LogOut size={24} className="text-muted cursor-pointer transition-all hover:text-red-400" />
      </nav>

      {/* Main Content Layout */}
      <main style={{ flex: 1, display: 'flex', gap: '1rem', padding: '1rem 1rem 1rem 0', height: '100vh' }}>
        
        {/* Left Column: Dashboard (Tickets List) */}
        <div className="glass-panel" style={{ width: '400px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
          <Dashboard 
            emergencies={emergencies} 
            selectedTicketId={selectedTicketId}
            onSelectTicket={setSelectedTicketId} 
          />
        </div>

        {/* Right Column: Dynamic Detail View */}
        <div className="glass-panel" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <TicketDetail ticket={selectedTicket} />
        </div>

      </main>

    </div>
  );
}

export default App;
