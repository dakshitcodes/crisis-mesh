import { BrowserRouter, Routes, Route } from "react-router-dom";
import Report from "./pages/report";
import Dashboard from "./pages/dashboard";
import BottomNav from "./components/BottomNav";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Routes>
          <Route path="/" element={<Report />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;