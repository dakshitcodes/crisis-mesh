import React from 'react';
import BuildingMap from './BuildingMap';
import { Bot, MapPin, Package, Clock, User, ShieldAlert } from 'lucide-react';

export default function TicketDetail({ ticket }) {
  if (!ticket) {
    return (
      <div className="flex-center glass-panel" style={{ height: '100%', flexDirection: 'column', color: 'var(--text-muted)' }}>
        <ShieldAlert size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
        <h3>Select an emergency ticket to view details</h3>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.5rem', padding: '1.5rem' }}>
      
      {/* Header Info */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div className="flex-between" style={{ marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Ticket Details</h2>
          <span className={`badge ${ticket.type === 'Fire' ? 'red' : ticket.type === 'Health' ? 'blue' : 'orange'}`}>
            {ticket.status.toUpperCase()}
          </span>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.75rem' }}>
            <User size={18} className="text-muted" />
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Requester</p>
              <p style={{ fontWeight: '500' }}>{ticket.requesterName}</p>
            </div>
          </div>
          
          <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.75rem' }}>
            <Clock size={18} className="text-muted" />
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Time Issued</p>
              <p style={{ fontWeight: '500' }}>{ticket.timestamp}</p>
            </div>
          </div>
          
          <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.75rem', gridColumn: 'span 2' }}>
            <MapPin size={18} className="text-muted" />
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location</p>
              <p style={{ fontWeight: '500' }}>{ticket.location.building} › {ticket.location.floor} › {ticket.location.zone}</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation Panel */}
      <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-purple)' }}>
        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <Bot size={24} color="var(--accent-purple)" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#c4b5fd' }}>AI Staff Assistant</h3>
        </div>
        <p style={{ lineHeight: '1.6', color: 'var(--text-main)' }}>
          {ticket.aiRecommendation}
        </p>
      </div>

      {/* Live Map Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Live Navigation</h3>
        <BuildingMap activeTicket={ticket} />
      </div>

    </div>
  );
}
