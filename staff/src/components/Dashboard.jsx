import React from 'react';
import { AlertCircle, Flame, HeartPulse, MapPin } from 'lucide-react';

const getIcon = (type) => {
  switch (type) {
    case 'Fire': return <Flame size={20} className="text-red-400" />;
    case 'Health': return <HeartPulse size={20} className="text-blue-400" />;
    case 'Security': default: return <AlertCircle size={20} className="text-orange-400" />;
  }
};

const getBadgeClass = (type) => {
  switch (type) {
    case 'Fire': return 'badge red animate-pulse-dot';
    case 'Health': return 'badge blue animate-pulse-dot';
    case 'Security': default: return 'badge orange';
  }
};

export default function Dashboard({ emergencies, onSelectTicket, selectedTicketId }) {
  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Incoming Tickets</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Active emergencies requiring immediate attention</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {emergencies.map((ticket) => (
          <div 
            key={ticket.id} 
            className={`glass-panel cursor-pointer transition-all ${selectedTicketId === ticket.id ? 'ring-2 ring-blue-500 bg-panel-hover' : ''}`}
            style={{ 
              padding: '1.25rem', 
              cursor: 'pointer',
              border: selectedTicketId === ticket.id ? '1px solid var(--accent-blue)' : '1px solid var(--border-color)',
              transform: selectedTicketId === ticket.id ? 'scale(1.02)' : 'scale(1)',
              transition: 'all 0.2s ease-in-out'
            }}
            onClick={() => onSelectTicket(ticket.id)}
          >
            <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
              <div className="flex-center" style={{ gap: '0.5rem' }}>
                {getIcon(ticket.type)}
                <span className={getBadgeClass(ticket.type)}>{ticket.type} Emergency</span>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{ticket.timestamp}</span>
            </div>
            
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              {ticket.id}: {ticket.description}
            </h3>
            
            <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <MapPin size={16} />
              <span>{ticket.location.building} - {ticket.location.floor} ({ticket.location.zone})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
