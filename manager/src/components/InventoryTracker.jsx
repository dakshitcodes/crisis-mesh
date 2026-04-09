import React from 'react';
import { inventoryGlobal } from '../data/mockData';

export default function InventoryTracker() {
  return (
    <div className="security-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="flex-between" style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.2)' }}>
        <h3 className="mono-text" style={{ fontSize: '1rem', color: 'var(--brand-cyan)' }}>INVENTORY_LOG</h3>
      </div>
      
      <div style={{ padding: '1rem', overflowY: 'auto', flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {inventoryGlobal.map(inv => {
            const percentage = (inv.stock / inv.maxStock) * 100;
            const isLow = percentage <= 20 || inv.status === 'LOW';
            
            return (
              <div key={inv.id} style={{ 
                padding: '1rem', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '6px',
                borderLeft: `3px solid ${isLow ? 'var(--accent-orange)' : 'var(--brand-cyan)'}`
              }}>
                <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{inv.item}</span>
                  <span className="mono-text" style={{ fontSize: '0.8rem', color: isLow ? 'var(--accent-orange)' : 'var(--brand-cyan)' }}>
                    {inv.stock} / {inv.maxStock}
                  </span>
                </div>
                
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>Location: {inv.location}</p>
                
                {/* Visual Progress Bar */}
                <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ 
                    height: '100%', width: `${percentage}%`, 
                    backgroundColor: isLow ? 'var(--accent-orange)' : 'var(--brand-cyan)',
                    transition: 'width 1s ease-in-out'
                  }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
