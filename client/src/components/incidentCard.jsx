import { Flame, Activity, ShieldAlert, Clock, MapPin, Users } from "lucide-react";

function IncidentCard({ incident }) {
  const isResolved = incident.status === "RESOLVED";
  const confidenceLevel = incident.reports > 2 ? "High" : "Low";

  return (
    <div className={`incident-card glass ${isResolved ? "resolved" : "active"}`}>
      <div className="card-header">
        <div className="card-title-group">
          <div className={`card-icon ${incident.type.toLowerCase()}`}>
            {incident.type === "Fire" && <Flame size={20} />}
            {incident.type === "Medical" && <Activity size={20} />}
            {incident.type === "Security" && <ShieldAlert size={20} />}
          </div>
          <div>
            <h3 className="card-title">{incident.type} Emergency</h3>
            <div className="card-time">
              <Clock size={12} />
              <span>{incident.time}</span>
            </div>
          </div>
        </div>
        <div className={`status-pill ${isResolved ? "resolved" : "active"}`}>
          {incident.status === 'ACTIVE' ? 'ONGOING' : incident.status}
        </div>
      </div>

      <div className="card-body">
        <div className="card-detail">
          <MapPin size={16} />
          <span>{incident.location}</span>
        </div>
        <div className="card-detail">
          <Users size={16} />
          <span>{incident.reports} Reports</span>
        </div>
        
        <div className={`confidence-badge ${confidenceLevel.toLowerCase()}`}>
          {confidenceLevel === "High" ? "⚠️ High Confidence" : "🟡 Low Confidence"}
        </div>
      </div>
    </div>
  );
}

export default IncidentCard;