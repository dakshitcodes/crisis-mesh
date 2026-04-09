import React from 'react';
import { mapEntities } from '../data/mockData';
import { MapPin, User, Navigation } from 'lucide-react';

export default function GlobalMap() {
  return (
    <div className="security-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.2)' }}>
        <h3 className="mono-text" style={{ fontSize: '1rem', color: 'var(--brand-cyan)' }}>GLOBAL_TRACKING_RADAR</h3>
      </div>
      
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', backgroundColor: '#050a14' }}>
        
        {/* Radar Scraper grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}></div>

        <div style={{
          position: 'absolute', left: '50%', top: '50%', width: '800px', height: '800px',
          transform: 'translate(-50%, -50%)', borderRadius: '50%',
          border: '1px solid rgba(6, 182, 212, 0.2)',
          boxShadow: 'inset 0 0 50px rgba(6, 182, 212, 0.1)'
        }}></div>

        {/* Emergencies */}
        {mapEntities.emergencies.map(e => (
          <div key={e.id} style={{
            position: 'absolute', left: `${e.pos.x}%`, top: `${e.pos.y}%`,
            transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10
          }}>
            <div style={{ 
              width: '24px', height: '24px', backgroundColor: 'rgba(239, 68, 68, 0.2)', borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--accent-red)',
              animation: 'pulse 2s infinite'
            }}>
              <MapPin size={14} color="var(--accent-red)" />
            </div>
          </div>
        ))}

        {/* Staff & Routes */}
        {mapEntities.staff.map(s => (
          <React.Fragment key={s.id}>
            {/* Staff Icon */}
            <div style={{
              position: 'absolute', left: `${s.pos.x}%`, top: `${s.pos.y}%`,
              transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 20
            }}>
              <div style={{ 
                width: '30px', height: '30px', backgroundColor: 'rgba(59, 130, 246, 0.3)', borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--brand-blue)'
              }}>
                <User size={16} color="var(--brand-blue)" />
              </div>
              <span className="mono-text" style={{ fontSize: '0.65rem', marginTop: '4px', padding: '2px 4px', backgroundColor: 'rgba(0,0,0,0.8)', color: 'var(--brand-blue)', borderRadius: '4px' }}>
                {s.name}
              </span>
            </div>

            {/* Routing Line */}
            {s.dest && (
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 5 }}>
                <line 
                  x1={`${s.pos.x}%`} y1={`${s.pos.y}%`}
                  x2={`${s.dest.x}%`} y2={`${s.dest.y}%`}
                  stroke="var(--brand-blue)" strokeWidth="1.5" strokeDasharray="4 4"
                  opacity="0.6"
                />
              </svg>
            )}
          </React.Fragment>
        ))}

      </div>
    </div>
  );
}
