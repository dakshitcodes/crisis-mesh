import { useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, LayoutDashboard } from "lucide-react";

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="bottom-nav">
      <button
        className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
        onClick={() => navigate("/")}
      >
        <AlertCircle size={24} />
        <span>Report</span>
      </button>

      <button
        className={`nav-item ${location.pathname === "/dashboard" ? "active" : ""}`}
        onClick={() => navigate("/dashboard")}
      >
        <LayoutDashboard size={24} />
        <span>Dashboard</span>
      </button>
    </div>
  );
}
