// ============================================================
//  CollectorDashboard.jsx  –  EcoTrack Garbage Collector View
//  Props accepted (from teammates):
//    reports         – array of report objects (same shape as Map)
//    onStatusChange  – optional callback(id, newStatus) so teammates
//                      can sync status changes back to shared state
// ============================================================

import { useState, useMemo } from "react";
import wasteData from "../data/wasteData.json";

// ── Sample data (used when teammates haven't connected yet) ──
// Once teammates pass in real `reports` prop, this is ignored.
const SAMPLE_REPORTS = [
  {
    id: "rpt-001",
    description: "Large pile of garbage near T Nagar bus stop",
    location: "T Nagar",
    lat: 13.0418, lng: 80.2341,
    status: "Pending",
    userName: "Priya S",
    imageUrl: null,
    timestamp: "2024-01-15T08:30:00Z",
    wasteType: "Mixed",
  },
  {
    id: "rpt-002",
    description: "Plastic bags blocking drain in Adyar",
    location: "Adyar",
    lat: 13.0012, lng: 80.2565,
    status: "In Progress",
    userName: "Karthik R",
    imageUrl: null,
    timestamp: "2024-01-15T09:45:00Z",
    wasteType: "Plastic",
  },
  {
    id: "rpt-003",
    description: "Overflowing bin near Tambaram market",
    location: "Tambaram",
    lat: 12.9249, lng: 80.1000,
    status: "Cleaned",
    userName: "Meena V",
    imageUrl: null,
    timestamp: "2024-01-14T14:00:00Z",
    wasteType: "Organic",
  },
  {
    id: "rpt-004",
    description: "Dumped construction debris on Anna Nagar road",
    location: "Anna Nagar",
    lat: 13.0850, lng: 80.2101,
    status: "Pending",
    userName: "Arun K",
    imageUrl: null,
    timestamp: "2024-01-15T11:00:00Z",
    wasteType: "Inert",
  },
  {
    id: "rpt-005",
    description: "E-waste dumped near Velachery lake",
    location: "Velachery",
    lat: 12.9815, lng: 80.2180,
    status: "Pending",
    userName: "Divya M",
    imageUrl: null,
    timestamp: "2024-01-15T10:15:00Z",
    wasteType: "Hazardous",
  },
  {
    id: "rpt-006",
    description: "Garbage bags left outside closed shop in Perambur",
    location: "Perambur",
    lat: 13.1189, lng: 80.2441,
    status: "In Progress",
    userName: "Ravi N",
    imageUrl: null,
    timestamp: "2024-01-15T07:50:00Z",
    wasteType: "Mixed",
  },
];

// ── Static notifications ──────────────────────────────────────
const NOTIFICATIONS = [
  {
    id: "n1",
    type: "drive",
    title: "Clean-up Drive – Marina Beach",
    date: "Jan 20, 2024",
    time: "7:00 AM",
    organizer: "Greater Chennai Corporation",
    icon: "🧹",
  },
  {
    id: "n2",
    type: "recycling",
    title: "Recycling Camp – Anna Nagar",
    date: "Jan 22, 2024",
    time: "9:00 AM",
    organizer: "EcoTrack & Tamil Nadu PCB",
    icon: "♻️",
  },
  {
    id: "n3",
    type: "drive",
    title: "Plastic-Free Campaign – T Nagar",
    date: "Jan 26, 2024",
    time: "6:30 AM",
    organizer: "EcoTrack Volunteers",
    icon: "🌱",
  },
];

// ── Status config ────────────────────────────────────────────
const STATUS_CONFIG = {
  Pending: {
    color:   "text-amber-400",
    bg:      "bg-amber-400/10",
    border:  "border-amber-400/30",
    dot:     "bg-amber-400",
    next:    "In Progress",
    nextLabel: "▶ Start",
  },
  "In Progress": {
    color:   "text-blue-400",
    bg:      "bg-blue-400/10",
    border:  "border-blue-400/30",
    dot:     "bg-blue-400",
    next:    "Cleaned",
    nextLabel: "✓ Mark Cleaned",
  },
  Cleaned: {
    color:   "text-green-400",
    bg:      "bg-green-400/10",
    border:  "border-green-400/30",
    dot:     "bg-green-400",
    next:    null,
    nextLabel: null,
  },
};

// ── Utility: format timestamp ────────────────────────────────
function formatTime(ts) {
  if (!ts) return "Unknown";
  const d = new Date(ts);
  return d.toLocaleString("en-IN", {
    day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
  });
}

// ── Sub-component: Stat Card ─────────────────────────────────
function StatCard({ label, value, icon, color }) {
  return (
    <div
      className={`rounded-xl border p-4 flex flex-col gap-1 ${color.bg} ${color.border} border`}
    >
      <div className="flex items-center justify-between">
        <span className="text-2xl">{icon}</span>
        <span className={`text-2xl font-bold ${color.text}`}>{value}</span>
      </div>
      <p className="text-xs text-gray-400 mt-1">{label}</p>
    </div>
  );
}

// ── Sub-component: Report Row ────────────────────────────────
function ReportRow({ report, onStatusChange }) {
  const cfg = STATUS_CONFIG[report.status] || STATUS_CONFIG["Pending"];

  return (
    <div
      className={`rounded-xl border p-4 transition-all hover:border-green-500/40 ${cfg.bg} ${cfg.border} border`}
    >
      <div className="flex items-start justify-between gap-3 flex-wrap">
        {/* Left info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`}
            />
            <p className="text-sm font-semibold text-white truncate">
              {report.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-400">
            <span>📍 {report.location}</span>
            <span>👤 {report.userName || "Anonymous"}</span>
            <span>🕐 {formatTime(report.timestamp)}</span>
            {report.wasteType && <span>🗑️ {report.wasteType}</span>}
          </div>
        </div>

        {/* Right: status + action */}
        <div className="flex flex-col items-end gap-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${cfg.color} ${cfg.bg} ${cfg.border}`}>
            {report.status}
          </span>
          {cfg.next && (
            <button
              onClick={() => onStatusChange(report.id, cfg.next)}
              className="text-xs px-3 py-1 rounded-lg bg-green-600 hover:bg-green-500 text-white font-semibold transition-colors"
            >
              {cfg.nextLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────
export default function CollectorDashboard({ reports: propReports, onStatusChange: propOnStatusChange }) {
  // Use prop data from teammates if available; otherwise use sample data
  const [localReports, setLocalReports] = useState(SAMPLE_REPORTS);
  const isUsingPropData = Array.isArray(propReports) && propReports.length > 0;
  const reports = isUsingPropData ? propReports : localReports;

  const [filterStatus, setFilterStatus] = useState("All");
  const [activeTab, setActiveTab]       = useState("reports"); // reports | stats | notifications

  // ---- Status change handler ----
  function handleStatusChange(id, newStatus) {
    if (isUsingPropData) {
      // Forward to teammate's shared state handler
      propOnStatusChange && propOnStatusChange(id, newStatus);
    } else {
      // Update local sample state
      setLocalReports((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
    }
  }

  // ---- Derived stats ----
  const stats = useMemo(() => ({
    total:      reports.length,
    pending:    reports.filter((r) => r.status === "Pending").length,
    inProgress: reports.filter((r) => r.status === "In Progress").length,
    cleaned:    reports.filter((r) => r.status === "Cleaned").length,
  }), [reports]);

  // ---- Filtered list ----
  const filtered = useMemo(() =>
    filterStatus === "All"
      ? [...reports].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      : reports.filter((r) => r.status === filterStatus)
          .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
    [reports, filterStatus]
  );

  return (
    <div className="w-full min-h-screen bg-gray-950 text-white p-4 md:p-6 font-sans">
      {/* ── Header ── */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🚛</span>
          <h1 className="text-xl font-bold text-white">Collector Dashboard</h1>
          <span className="ml-auto text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded-full">
            Chennai Zone
          </span>
        </div>
        <p className="text-xs text-gray-500 ml-9">
          Manage and track waste reports across the city
        </p>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard label="Total Reports"  value={stats.total}      icon="📋" color={{ bg: "bg-gray-800/50",  border: "border-gray-700/50",  text: "text-white"     }} />
        <StatCard label="Pending"        value={stats.pending}    icon="🕐" color={{ bg: "bg-amber-400/10",  border: "border-amber-400/30",  text: "text-amber-400" }} />
        <StatCard label="In Progress"    value={stats.inProgress} icon="⚙️" color={{ bg: "bg-blue-400/10",   border: "border-blue-400/30",   text: "text-blue-400"  }} />
        <StatCard label="Cleaned"        value={stats.cleaned}    icon="✅" color={{ bg: "bg-green-400/10",  border: "border-green-400/30",  text: "text-green-400" }} />
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 bg-gray-900 rounded-xl p-1 mb-5 border border-gray-800">
        {[
          { key: "reports",       label: "🗂️ Reports" },
          { key: "stats",         label: "📊 City Stats" },
          { key: "notifications", label: "📢 Events" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
              activeTab === tab.key
                ? "bg-green-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ══════════════════════════════════════════ */}
      {/* ── TAB: REPORTS ── */}
      {/* ══════════════════════════════════════════ */}
      {activeTab === "reports" && (
        <div>
          {/* Filter row */}
          <div className="flex flex-wrap gap-2 mb-4">
            {["All", "Pending", "In Progress", "Cleaned"].map((s) => {
              const cfg = STATUS_CONFIG[s] || {};
              return (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    filterStatus === s
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-transparent text-gray-400 border-gray-700 hover:border-gray-500"
                  }`}
                >
                  {s}{" "}
                  <span className="opacity-60">
                    ({s === "All" ? reports.length : reports.filter((r) => r.status === s).length})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Report list */}
          <div className="flex flex-col gap-3">
            {filtered.length === 0 ? (
              <div className="text-center py-10 text-gray-500 text-sm">
                No reports found for "{filterStatus}"
              </div>
            ) : (
              filtered.map((r) => (
                <ReportRow
                  key={r.id}
                  report={r}
                  onStatusChange={handleStatusChange}
                />
              ))
            )}
          </div>

          {isUsingPropData && (
            <p className="text-xs text-green-500/60 mt-4 text-center">
              ✓ Connected to live report data from ReportForm
            </p>
          )}
          {!isUsingPropData && (
            <p className="text-xs text-amber-500/60 mt-4 text-center">
              ⚠ Using sample data — connect teammate's reports prop to see live data
            </p>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* ── TAB: CITY STATS ── */}
      {/* ══════════════════════════════════════════ */}
      {activeTab === "stats" && (
        <div className="space-y-4">
          {/* Chennai overview */}
          <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-4">
            <h2 className="text-sm font-bold text-green-400 mb-3">
              📍 Chennai – Daily Snapshot
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                ["Waste Generated", `${wasteData.chennai.waste_generated_TPD.toLocaleString()} TPD`],
                ["Waste Collected", `${wasteData.chennai.waste_collected_TPD.toLocaleString()} TPD`],
                ["Waste Processed", `${wasteData.chennai.waste_processed_TPD.toLocaleString()} TPD`],
                ["Collection Efficiency", `${wasteData.chennai.collection_efficiency_percent}%`],
                ["Processing Efficiency", `${wasteData.chennai.processing_efficiency_percent}%`],
                ["Population", wasteData.chennai.population.toLocaleString("en-IN")],
              ].map(([label, val]) => (
                <div key={label} className="bg-gray-900/60 rounded-lg p-2 border border-gray-800">
                  <p className="text-gray-400">{label}</p>
                  <p className="text-white font-bold mt-0.5">{val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Zone breakdown */}
          <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-4">
            <h2 className="text-sm font-bold text-white mb-3">🗺️ Zone Breakdown</h2>
            <div className="space-y-2">
              {wasteData.chennai.zones.map((z) => {
                const maxTPD = Math.max(...wasteData.chennai.zones.map((x) => x.TPD));
                const pct = Math.round((z.TPD / maxTPD) * 100);
                const barColor =
                  z.waste_level === "High" ? "#ef4444"
                  : z.waste_level === "Medium" ? "#f59e0b"
                  : "#4ade80";
                return (
                  <div key={z.name} className="text-xs">
                    <div className="flex justify-between mb-0.5">
                      <span className="text-gray-300">
                        {z.name}
                        {z.hotspot && <span className="ml-1 text-red-400 text-[10px]">🔥</span>}
                      </span>
                      <span className="text-gray-400">{z.TPD} TPD</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: barColor }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Waste composition */}
          <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-4">
            <h2 className="text-sm font-bold text-white mb-3">
              ♻️ Waste Composition (CPCB Data)
            </h2>
            <div className="space-y-2">
              {wasteData.waste_composition.map((w) => (
                <div key={w.key} className="text-xs">
                  <div className="flex justify-between mb-0.5">
                    <span className="text-gray-300">{w.type}</span>
                    <span className="text-gray-400">{w.percentage}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${w.percentage}%`, backgroundColor: w.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* National context */}
          <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-4">
            <h2 className="text-sm font-bold text-white mb-3">🇮🇳 National Context</h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                ["Total Waste (India)", `${(wasteData.national_stats.total_waste_generated_TPD / 1000).toFixed(0)}K TPD`],
                ["Processed", `${(wasteData.national_stats.total_waste_processed_TPD / 1000).toFixed(0)}K TPD`],
                ["Processing Rate", `${wasteData.national_stats.processing_efficiency_percent}%`],
                ["Cities Covered", wasteData.national_stats.cities_covered.toLocaleString()],
              ].map(([l, v]) => (
                <div key={l} className="bg-gray-800/60 rounded-lg p-2">
                  <p className="text-gray-400">{l}</p>
                  <p className="text-white font-bold mt-0.5">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* ── TAB: NOTIFICATIONS / EVENTS ── */}
      {/* ══════════════════════════════════════════ */}
      {activeTab === "notifications" && (
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-white">Upcoming Events</h2>
          {NOTIFICATIONS.map((n) => (
            <div
              key={n.id}
              className="rounded-xl border border-green-500/20 bg-green-500/5 p-4 flex gap-3"
            >
              <span className="text-2xl">{n.icon}</span>
              <div>
                <p className="text-sm font-semibold text-white">{n.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  📅 {n.date} at {n.time}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Organised by {n.organizer}
                </p>
                <span
                  className={`mt-2 inline-block text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                    n.type === "drive"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-blue-500/20 text-blue-400"
                  }`}
                >
                  {n.type === "drive" ? "🧹 Clean-up Drive" : "♻️ Recycling Event"}
                </span>
              </div>
            </div>
          ))}

          {/* Awareness tips */}
          <h2 className="text-sm font-bold text-white mt-6">💡 Awareness Tips</h2>
          {wasteData.awareness_tips.map((tip) => (
            <div
              key={tip.id}
              className="rounded-xl border border-gray-700 bg-gray-900/50 p-3 flex gap-3"
            >
              <span className="text-green-400 font-bold text-sm">{tip.id}.</span>
              <div>
                <p className="text-[10px] text-green-400 font-semibold uppercase tracking-wide">
                  {tip.category}
                </p>
                <p className="text-xs text-gray-300 mt-0.5">{tip.tip}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── How teammates connect to this component ──────────────────
//
//  import CollectorDashboard from "./components/CollectorDashboard";
//
//  // Pass reports array and a status-change handler:
//  <CollectorDashboard
//    reports={reports}                            // shared state array
//    onStatusChange={(id, newStatus) => {
//      setReports(prev =>
//        prev.map(r => r.id === id ? { ...r, status: newStatus } : r)
//      );
//    }}
//  />
//
//  If you don't pass reports, the dashboard shows built-in sample data
//  so it always looks good during development.
