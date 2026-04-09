import React from 'react';
import { Activity, ShieldCheck, Users, Package } from 'lucide-react';
import { systemMetrics, globalRequests } from '../data/mockData';

export default function Overview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      
      {/* Top Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        <div className="security-panel" style={{ padding: '1.25rem' }}>
          <div className="flex-between" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Emergencies</span>
            <Activity size={18} color="var(--accent-red)" />
          </div>
          <div className="metric-value" style={{ color: 'var(--accent-red)' }}>{systemMetrics.activeEmergencies}</div>
        </div>

        <div className="security-panel" style={{ padding: '1.25rem' }}>
          <div className="flex-between" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Resolved Today</span>
            <ShieldCheck size={18} color="var(--accent-green)" />
          </div>
          <div className="metric-value" style={{ color: 'var(--accent-green)' }}>{systemMetrics.resolvedToday}</div>
        </div>

        <div className="security-panel" style={{ padding: '1.25rem' }}>
          <div className="flex-between" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Staff Deployed</span>
            <Users size={18} color="var(--brand-blue)" />
          </div>
          <div className="metric-value" style={{ color: 'var(--brand-blue)' }}>{systemMetrics.staffOnDuty}</div>
        </div>

        <div className="security-panel" style={{ padding: '1.25rem' }}>
          <div className="flex-between" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Inventory Alerts</span>
            <Package size={18} color="var(--accent-orange)" />
          </div>
          <div className="metric-value" style={{ color: 'var(--accent-orange)' }}>{systemMetrics.inventoryAlerts}</div>
        </div>
      </div>

      {/* Main Request Logs */}
      <div className="security-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.2)' }}>
          <h3 className="mono-text" style={{ fontSize: '1rem', color: 'var(--brand-cyan)' }}>GLOBAL_REQUEST_LOG</h3>
        </div>
        
        <div style={{ padding: '1rem', overflowY: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>ID</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>Status</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>Type</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>Location</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>Staff Assigned</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>Time</th>
              </tr>
            </thead>
            <tbody className="mono-text" style={{ fontSize: '0.85rem' }}>
              {globalRequests.map(req => (
                <tr key={req.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', opacity: req.status === 'RESOLVED' ? 0.5 : 1 }}>
                  <td style={{ padding: '0.75rem' }}>{req.id}</td>
                  <td style={{ padding: '0.75rem' }}>
                    <span style={{ 
                      padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem',
                      backgroundColor: req.status === 'ACTIVE' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                      color: req.status === 'ACTIVE' ? 'var(--accent-red)' : 'var(--accent-green)'
                    }}>
                      {req.status}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem' }}>{req.type}</td>
                  <td style={{ padding: '0.75rem' }}>{req.location}</td>
                  <td style={{ padding: '0.75rem', color: 'var(--brand-blue)' }}>{req.assignedStaff}</td>
                  <td style={{ padding: '0.75rem' }}>{req.timeElapsed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
