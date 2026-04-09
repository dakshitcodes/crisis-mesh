import { useEffect, useState } from "react";
import IncidentCard from "../components/incidentCard";
import socket from "../services/socket";
import { ActivitySquare, Signal } from "lucide-react";

function Dashboard() {
  const [incidents, setIncidents] = useState([]);
  const [filter, setFilter] = useState("ALL");

  // Mock data setup for visual testing
  useEffect(() => {
    const mockData = [
      {
        id: 1,
        type: "Fire",
        location: "Kitchen - Floor 2",
        reports: 3,
        status: "ACTIVE",
        time: "Just now",
      },
      {
        id: 2,
        type: "Medical",
        location: "Lobby - Ground Floor",
        reports: 1,
        status: "ACTIVE",
        time: "5 mins ago",
      },
      {
        id: 3,
        type: "Security",
        location: "Parking - Basement",
        reports: 4,
        status: "RESOLVED",
        time: "1 hr ago",
      }
    ];
    setIncidents(mockData);
  }, []);

  useEffect(() => {
    socket.on("newIncident", (data) => {
      setIncidents((prev) => [data, ...prev]);
    });

    return () => socket.off("newIncident");
  }, []);

  return (
    <div className="page-container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title" style={{ fontSize: '24px', margin: 0 }}>
            <ActivitySquare size={28} color="var(--medic-blue)" />
            Live Dashboard
          </h1>
          <p style={{ marginTop: '8px' }}>Tracking active emergencies</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--safe-green)', background: 'var(--safe-green-glow)', padding: '6px 12px', borderRadius: '16px', fontSize: '13px', fontWeight: '600' }}>
          <Signal size={16} />
          Live
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button 
          onClick={() => setFilter("ALL")}
          style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600', transition: 'all 0.2s', background: filter === "ALL" ? 'var(--text-primary)' : 'var(--bg-card)', color: filter === "ALL" ? 'var(--bg-main)' : 'var(--text-secondary)', border: '1px solid var(--border)' }}
        >
          All
        </button>
        <button 
          onClick={() => setFilter("ACTIVE")}
          style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600', transition: 'all 0.2s', background: filter === "ACTIVE" ? 'var(--crisis-red-glow)' : 'var(--bg-card)', color: filter === "ACTIVE" ? 'var(--crisis-red)' : 'var(--text-secondary)', border: '1px solid var(--border)' }}
        >
          Ongoing
        </button>
        <button 
          onClick={() => setFilter("RESOLVED")}
          style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600', transition: 'all 0.2s', background: filter === "RESOLVED" ? 'var(--safe-green-glow)' : 'var(--bg-card)', color: filter === "RESOLVED" ? 'var(--safe-green)' : 'var(--text-secondary)', border: '1px solid var(--border)' }}
        >
          Resolved
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {incidents.filter(inc => filter === "ALL" ? true : inc.status === filter).length === 0 ? (
          <div className="empty-state">
            <ActivitySquare size={48} />
            <p>No {filter === "ALL" ? "" : filter === "ACTIVE" ? "ongoing " : "resolved "}incidents reported.</p>
          </div>
        ) : (
          incidents.filter(inc => filter === "ALL" ? true : inc.status === filter).map((incident) => (
            <IncidentCard key={incident.id} incident={incident} />
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;