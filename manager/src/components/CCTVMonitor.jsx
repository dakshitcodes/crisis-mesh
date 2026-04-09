import React from 'react';
import { cameras } from '../data/mockData';
import { Video, AlertTriangle } from 'lucide-react';

export default function CCTVMonitor() {
  return (
    <div className="security-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="flex-between" style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.2)' }}>
        <h3 className="mono-text" style={{ fontSize: '1rem', color: 'var(--brand-cyan)' }}>CCTV_FEEDS</h3>
        <span className="mono-text" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>4 ONLINE / 0 OFFLINE</span>
      </div>
      
      <div style={{ flex: 1, padding: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '1rem', overflowY: 'hidden' }}>
        {cameras.map((cam, idx) => (
          <div key={cam.id} className="scanlines" style={{ 
            position: 'relative', borderRadius: '4px', overflow: 'hidden', 
            backgroundColor: '#1a1a1a', border: cam.isAlert ? '2px solid var(--accent-red)' : '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            
            {/* Fake Video Feed Content (Static Noise + Text) */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
            
            <Video size={32} color={cam.isAlert ? "var(--accent-red)" : "rgba(255,255,255,0.1)"} style={{ opacity: cam.isAlert ? 0.3 : 1 }} />
            
            {/* OSD Overlay */}
            <div style={{ position: 'absolute', top: '8px', left: '8px', display: 'flex', flexDirection: 'column' }}>
              <span className="mono-text" style={{ fontSize: '0.65rem', color: 'white', backgroundColor: 'rgba(0,0,0,0.6)', padding: '2px 4px', textShadow: '0 1px 2px black' }}>
                {cam.id}
              </span>
            </div>
            
            <div style={{ position: 'absolute', bottom: '8px', left: '8px', right: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <span className="mono-text" style={{ fontSize: '0.65rem', color: 'white', textShadow: '0 1px 2px black' }}>
                {cam.location}
              </span>
              <span className="mono-text" style={{ fontSize: '0.65rem', color: cam.isAlert ? 'var(--accent-red)' : 'var(--accent-green)', textShadow: '0 1px 2px black', fontWeight: 'bold' }}>
                ● REC
              </span>
            </div>

            {cam.isAlert && (
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(239, 68, 68, 0.1)', pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <AlertTriangle size={24} color="var(--accent-red)" className="animate-pulse-dot" />
                  <span className="mono-text" style={{ color: 'var(--accent-red)', fontSize: '0.75rem', marginTop: '4px', fontWeight: 'bold' }}>INCIDENT DETECTED</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
