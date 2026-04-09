import React from 'react';
import { MapPin, Navigation, Package, User } from 'lucide-react';
import { staffLocation, inventoryItems } from '../data/mockData';

export default function BuildingMap({ activeTicket }) {
  // If no ticket selected, show simple map
  const targetLocation = activeTicket ? activeTicket.location.coordinates : null;
  const targetInventory = activeTicket && activeTicket.recommendedInventoryId 
    ? inventoryItems.find(i => i.id === activeTicket.recommendedInventoryId)
    : null;

  return (
    <div className="glass-panel" style={{ height: '400px', width: '100%', position: 'relative', overflow: 'hidden', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
      {/* Background Grid Pattern (Simulating Floor Plan) */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        backgroundColor: 'rgba(15, 23, 42, 0.8)'
      }}></div>

      {/* Hallways Simulation overlay */}
      <div style={{ position: 'absolute', top: '40%', left: 0, right: 0, height: '60px', backgroundColor: 'rgba(255,255,255,0.03)' }}></div>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: '45%', width: '80px', backgroundColor: 'rgba(255,255,255,0.03)' }}></div>

      {/* Staff Location Marker */}
      <div style={{
        position: 'absolute', left: `${staffLocation.coordinates.x}%`, top: `${staffLocation.coordinates.y}%`,
        transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10
      }}>
        <div style={{ width: '40px', height: '40px', backgroundColor: 'rgba(59, 130, 246, 0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--accent-blue)', boxShadow: '0 0 15px rgba(59, 130, 246, 0.5)' }}>
          <User size={20} color="#60a5fa" />
        </div>
        <span style={{ fontSize: '0.7rem', fontWeight: 'bold', marginTop: '0.25rem', color: '#93c5fd', backgroundColor: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px' }}>You</span>
      </div>

      {/* User/Emergency Marker */}
      {targetLocation && (
        <>
          <div style={{
            position: 'absolute', left: `${targetLocation.x}%`, top: `${targetLocation.y}%`,
            transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10
          }}>
            <div className="animate-pulse-dot" style={{ width: '40px', height: '40px', backgroundColor: 'rgba(239, 68, 68, 0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--accent-red)', boxShadow: '0 0 15px rgba(239, 68, 68, 0.6)' }}>
              <MapPin size={20} color="#f87171" />
            </div>
            <span style={{ fontSize: '0.7rem', fontWeight: 'bold', marginTop: '0.25rem', color: '#fca5a5', backgroundColor: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px' }}>Emergency</span>
          </div>

          {/* Simple SVG Line routing (Staff to Emergency) */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
            <line 
              x1={`${staffLocation.coordinates.x}%`} y1={`${staffLocation.coordinates.y}%`}
              x2={`${targetLocation.x}%`} y2={`${targetLocation.y}%`}
              stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeDasharray="6 6"
            />
          </svg>
        </>
      )}

      {/* Nearest Tool/Inventory Marker */}
      {targetInventory && (
        <div style={{
          position: 'absolute', left: `${targetInventory.coordinates.x}%`, top: `${targetInventory.coordinates.y}%`,
          transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10
        }}>
          <div style={{ width: '36px', height: '36px', backgroundColor: 'rgba(16, 185, 129, 0.2)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--accent-green)', boxShadow: '0 0 10px rgba(16, 185, 129, 0.4)' }}>
            <Package size={18} color="#34d399" />
          </div>
          <span style={{ fontSize: '0.7rem', fontWeight: 'bold', marginTop: '0.25rem', color: '#6ee7b7', backgroundColor: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px', whiteSpace: 'nowrap' }}>
            {targetInventory.name}
          </span>
        </div>
      )}
      
      {/* All static inventory (faded) if no specific one is targeted */}
      {!targetInventory && !activeTicket && inventoryItems.map(inv => (
        <div key={inv.id} style={{
          position: 'absolute', left: `${inv.coordinates.x}%`, top: `${inv.coordinates.y}%`,
          transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 5, opacity: 0.5
        }}>
          <div style={{ width: '24px', height: '24px', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--accent-green)' }}>
            <Package size={12} color="#34d399" />
          </div>
        </div>
      ))}
    </div>
  );
}
