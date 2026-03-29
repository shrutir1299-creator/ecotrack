// ============================================================
//  App.jsx  –  EcoTrack Root with Routing + Shared State
//  Place in: src/App.jsx
//
//  HOW THE DATA FLOWS:
//  ReportsProvider (here)
//    → Report.jsx       calls submitReport()   → adds to reports[]
//    → MapPage          reads reports[]        → shows pins on map
//    → CollectorPage    reads + updateStatus() → changes status
//    → Home.jsx         reads reports[]        → shows counts
// ============================================================

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReportsProvider, useReports }  from "./context/ReportsContext";

import Navbar         from "./components/Navbar";
import Footer         from "./components/Footer";
import Home           from "./pages/Home";
import Report         from "./pages/Report";
import Awareness      from "./pages/Awareness";
import MapComponent   from "./components/Map";
import CollectorDashboard from "./components/CollectorDashboard";

// ── Map page: pulls live reports from shared context ───────
function MapPage() {
  const { reports } = useReports();
  return <MapComponent reports={reports} />;
}

// ── Collector page: pulls reports + status updater ─────────
function CollectorPage() {
  const { reports, updateStatus } = useReports();
  return (
    <CollectorDashboard
      externalReports={reports}
      onStatusChange={updateStatus}
    />
  );
}

// ── Inner shell (needs to be inside ReportsProvider) ───────
function AppShell() {
  return (
    <div className="eco-app">
      <Navbar />
      <main className="eco-main">
        <Routes>
          <Route path="/"          element={<Home />}          />
          <Route path="/report"    element={<Report />}        />
          <Route path="/map"       element={<MapPage />}       />
          <Route path="/collector" element={<CollectorPage />} />
          <Route path="/awareness" element={<Awareness />}     />
          <Route path="*" element={
            <div className="eco-placeholder">
              <div className="eco-placeholder-inner">
                <span className="eco-placeholder-icon">🌿</span>
                <h2>Page not found</h2>
                <a href="/" className="eco-back-btn">Go Home</a>
              </div>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

// ── Root: BrowserRouter → ReportsProvider → AppShell ───────
export default function App() {
  return (
    <BrowserRouter>
      <ReportsProvider>
        <AppShell />
      </ReportsProvider>
    </BrowserRouter>
  );
}
