// ============================================================
//  ReportsContext.jsx — SHARED STATE FOR ALL TEAMMATES
//  Place in: src/context/ReportsContext.jsx
//
//  📌 Report.jsx        → submitReport()
//  📌 CollectorDashboard.jsx → updateStatus() (pass via onStatusChange prop)
//  📌 Map.jsx           → pass reports as prop
//  📌 Home.jsx / Stats  → read reports[] for counts
// ============================================================

import { createContext, useContext, useState } from "react";

const ReportsContext = createContext(null);

// ── Seed data – India-wide cities ───────────────────────────
const SEED_REPORTS = [
  {
    id: 1,
    location: "MG Road, Bengaluru",
    zone: "Bengaluru",
    lat: 12.9757,
    lng: 77.6011,
    wasteType: "Mixed / Plastic",
    description: "Overflowing bin near bus stop, spilling onto pavement",
    status: "In Progress",
    points: 10,
    image: null,
    reportedBy: "Citizen_A",
    reportedAt: new Date("2025-03-20T10:00:00").toISOString(),
  },
  {
    id: 2,
    location: "Anna Nagar, Chennai",
    zone: "Chennai",
    lat: 13.0850,
    lng: 80.2101,
    wasteType: "Organic",
    description: "Plastic waste dumped near park entrance",
    status: "Cleaned",
    points: 10,
    image: null,
    reportedBy: "Citizen_B",
    reportedAt: new Date("2025-03-21T14:30:00").toISOString(),
  },
  {
    id: 3,
    location: "Bandra West, Mumbai",
    zone: "Mumbai",
    lat: 19.0596,
    lng: 72.8295,
    wasteType: "Plastic",
    description: "Large pile of plastic bags near the drain",
    status: "Pending",
    points: 10,
    image: null,
    reportedBy: "Citizen_C",
    reportedAt: new Date("2025-03-22T09:00:00").toISOString(),
  },
  {
    id: 4,
    location: "Connaught Place, Delhi",
    zone: "Delhi",
    lat: 28.6315,
    lng: 77.2167,
    wasteType: "Mixed",
    description: "Garbage bags not picked up for 3 days",
    status: "Pending",
    points: 10,
    image: null,
    reportedBy: "Citizen_D",
    reportedAt: new Date("2025-03-23T08:00:00").toISOString(),
  },
  {
    id: 5,
    location: "Park Street, Kolkata",
    zone: "Kolkata",
    lat: 22.5514,
    lng: 88.3519,
    wasteType: "Organic / Food",
    description: "Food waste from market dumped on roadside",
    status: "In Progress",
    points: 10,
    image: null,
    reportedBy: "Citizen_E",
    reportedAt: new Date("2025-03-24T11:00:00").toISOString(),
  },
];

// ── Provider ─────────────────────────────────────────────────
export function ReportsProvider({ children }) {
  const [reports,     setReports]     = useState(SEED_REPORTS);
  const [totalPoints, setTotalPoints] = useState(50); // 5 seed reports × 10 pts

  // Called by Report.jsx when user submits
  const submitReport = ({ location, description, image }) => {
    const newReport = {
      id:         Date.now(),
      location,
      zone:       location.split(",").pop()?.trim() || "India",
      lat:        20.5937, // default centre of India
      lng:        78.9629,
      wasteType:  "Mixed",
      description,
      image,
      status:     "Pending",
      points:     10,
      reportedBy: "You",
      reportedAt: new Date().toISOString(),
    };
    setReports((prev) => [newReport, ...prev]);
    setTotalPoints((p) => p + 10);
    return newReport;
  };

  // Called by CollectorDashboard.jsx when status changes
  const updateStatus = (id, newStatus) => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  return (
    <ReportsContext.Provider value={{ reports, totalPoints, submitReport, updateStatus }}>
      {children}
    </ReportsContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────
export function useReports() {
  const ctx = useContext(ReportsContext);
  if (!ctx) throw new Error("useReports must be inside <ReportsProvider>");
  return ctx;
}
