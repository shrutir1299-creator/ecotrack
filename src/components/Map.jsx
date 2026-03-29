// ============================================================
//  Map.jsx  –  EcoTrack India Waste Map
//  Place in: src/components/Map.jsx
//
//  Props:
//    reports → array from ReportsContext (passed by App.jsx automatically)
//
//  FIX for "map not visible":
//    The map needs a container with an EXPLICIT pixel height.
//    We set it to (100vh - 64px navbar) so it fills the screen.
//    This is the #1 reason Google Maps shows blank.
// ============================================================

import { useState, useCallback, useRef } from "react";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";
import wasteData from "../data/wasteData.json";

const LIBRARIES = ["visualization"];

// Centre of India (used when no reports passed)
const INDIA_CENTER = { lat: 20.5937, lng: 78.9629 };

// Dark eco map style
const MAP_STYLE = [
  { elementType: "geometry",            stylers: [{ color: "#0f1a12" }] },
  { elementType: "labels.text.stroke",  stylers: [{ color: "#0f1a12" }] },
  { elementType: "labels.text.fill",    stylers: [{ color: "#6aad7c" }] },
  { featureType: "road", elementType: "geometry",        stylers: [{ color: "#1c3325" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#132821" }] },
  { featureType: "water", elementType: "geometry",       stylers: [{ color: "#0a2318" }] },
  { featureType: "poi.park", elementType: "geometry",    stylers: [{ color: "#162e1b" }] },
  { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#2d5a3a" }] },
];

function getMarkerIcon(status) {
  const colors = { Pending: "#ef4444", "In Progress": "#f59e0b", Cleaned: "#22c55e" };
  const color  = colors[status] || "#60a5fa";
  return {
    path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5 14.5 7.62 14.5 9 13.38 11.5 12 11.5z",
    fillColor:   color,
    fillOpacity: 1,
    strokeColor: "#fff",
    strokeWeight: 1.5,
    scale: 1.6,
    anchor: { x: 12, y: 22 },
  };
}

function statusColor(status) {
  if (status === "Cleaned")     return "#22c55e";
  if (status === "In Progress") return "#f59e0b";
  return "#ef4444";
}

export default function Map({ reports }) {
  // Fall back to wasteData seed if no reports passed
  const allReports = reports && reports.length > 0 ? reports : wasteData.sampleReports;

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "",
    libraries: LIBRARIES,
  });

  const [selected,     setSelected]     = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const mapRef = useRef(null);

  const onMapLoad = useCallback((map) => { mapRef.current = map; }, []);

  const filtered = filterStatus === "All"
    ? allReports
    : allReports.filter((r) => r.status === filterStatus);

  const stats = {
    pending:    allReports.filter((r) => r.status === "Pending").length,
    inProgress: allReports.filter((r) => r.status === "In Progress").length,
    cleaned:    allReports.filter((r) => r.status === "Cleaned").length,
  };

  // ── Error state ──────────────────────────────────────────
  if (loadError) return (
    <div style={m.errorBox}>
      <span style={{ fontSize: 36 }}>🗺️</span>
      <p style={{ color: "#ef4444", fontWeight: 700, fontSize: 15 }}>Google Maps failed to load.</p>
      <p style={{ color: "#64748b", fontSize: 13 }}>
        Check <code style={{ color: "#4ade80" }}>VITE_GOOGLE_MAPS_API_KEY</code> in your <code style={{ color: "#4ade80" }}>.env</code> file,
        then restart the dev server with <code style={{ color: "#4ade80" }}>npm run dev</code>.
      </p>
    </div>
  );

  // ── Loading state ────────────────────────────────────────
  if (!isLoaded) return (
    <div style={m.loadingBox}>
      <div style={m.spinner} />
      <p style={{ color: "#4ade80", fontSize: 14, marginTop: 12 }}>Loading map…</p>
    </div>
  );

  return (
    <div style={m.wrapper}>

      {/* ── Top bar ── */}
      <div style={m.topBar}>
        <div>
          <p style={m.topTitle}>🌍 EcoTrack — India Waste Map</p>
          <p style={m.topSub}>{allReports.length} reports across India</p>
        </div>
        <div style={m.statsRow}>
          {[
            { label: "Pending",     val: stats.pending,    color: "#ef4444" },
            { label: "In Progress", val: stats.inProgress, color: "#f59e0b" },
            { label: "Cleaned",     val: stats.cleaned,    color: "#22c55e" },
          ].map((s) => (
            <div key={s.label} style={m.statItem}>
              <span style={{ color: s.color, fontWeight: 700, fontSize: 16 }}>{s.val}</span>
              <span style={{ color: "#64748b", fontSize: 11 }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Filter bar ── */}
      <div style={m.filterBar}>
        {["All", "Pending", "In Progress", "Cleaned"].map((f) => (
          <button
            key={f}
            onClick={() => setFilterStatus(f)}
            style={{
              padding:    "5px 12px",
              borderRadius: 20,
              border:     `1px solid ${filterStatus === f ? "#4ade80" : "#1e3d27"}`,
              background: filterStatus === f ? "#4ade80" : "transparent",
              color:      filterStatus === f ? "#0b1a0f" : "#64748b",
              fontSize:   12,
              fontWeight: 600,
              cursor:     "pointer",
              fontFamily: "inherit",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ── MAP CONTAINER — explicit height is required ── */}
      <div style={m.mapContainer}>
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
          center={INDIA_CENTER}
          zoom={5}
          options={{
            styles:           MAP_STYLE,
            disableDefaultUI: false,
            zoomControl:      true,
            streetViewControl: false,
            mapTypeControl:   false,
            fullscreenControl: true,
          }}
          onLoad={onMapLoad}
        >
          {filtered.map((report) => (
            <Marker
              key={report.id}
              position={{ lat: Number(report.lat) || 20.5937, lng: Number(report.lng) || 78.9629 }}
              icon={getMarkerIcon(report.status)}
              onClick={() => setSelected(report)}
            />
          ))}

          {selected && (
            <InfoWindow
              position={{ lat: Number(selected.lat) || 20.5937, lng: Number(selected.lng) || 78.9629 }}
              onCloseClick={() => setSelected(null)}
            >
              <div style={m.infoWin}>
                <p style={m.infoTitle}>{selected.location}</p>
                {selected.wasteType  && <p style={m.infoMeta}>🗑️ {selected.wasteType}</p>}
                <p style={m.infoMeta}>📝 {selected.description}</p>
                {selected.reportedBy && <p style={m.infoMeta}>👤 {selected.reportedBy}</p>}
                <span style={{
                  display:    "inline-block",
                  marginTop:  6,
                  padding:    "2px 10px",
                  borderRadius: 12,
                  fontSize:   11,
                  fontWeight: 700,
                  color:      "#0a1510",
                  background: statusColor(selected.status),
                }}>
                  {selected.status}
                </span>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>

        {/* Legend */}
        <div style={m.legend}>
          <p style={m.legendTitle}>Status</p>
          {[
            { label: "Pending",     color: "#ef4444" },
            { label: "In Progress", color: "#f59e0b" },
            { label: "Cleaned",     color: "#22c55e" },
          ].map((l) => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color, flexShrink: 0 }} />
              <span style={{ color: "#94a3b8", fontSize: 11 }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Awareness strip ── */}
      <div style={m.strip}>
        ♻️ <span style={{ color: "#4ade80", fontWeight: 600 }}>Tip:</span>{" "}
        <span style={{ color: "#64748b", fontSize: 12 }}>
          Segregate waste into Wet (green), Dry (blue) and Hazardous (red) before disposal.
          India generates <strong style={{ color: "#4ade80" }}>150,000 tons</strong> of waste daily — every report helps!
        </span>
      </div>
    </div>
  );
}

// ── Map styles ────────────────────────────────────────────────
const m = {
  wrapper:      { display: "flex", flexDirection: "column", height: "calc(100vh - 64px)", background: "#0a1510", fontFamily: "inherit" },
  topBar:       { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", background: "#0d1f16", borderBottom: "1px solid #1e3d27", flexWrap: "wrap", gap: 8 },
  topTitle:     { fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", fontWeight: 700, fontSize: 14, color: "#4ade80", margin: 0 },
  topSub:       { fontSize: 11, color: "#64748b", margin: 0 },
  statsRow:     { display: "flex", gap: 16 },
  statItem:     { display: "flex", flexDirection: "column", alignItems: "center", gap: 1 },
  filterBar:    { display: "flex", gap: 6, padding: "8px 16px", background: "#0d1f16", borderBottom: "1px solid #1e3d27", flexWrap: "wrap" },
  // THE FIX: explicit flex: 1 and minHeight so the map has a real height to render into
  mapContainer: { flex: 1, position: "relative", minHeight: 300 },
  legend:       { position: "absolute", top: 12, right: 12, background: "rgba(13,31,22,0.92)", border: "1px solid #1e3d27", borderRadius: 10, padding: "10px 12px", backdropFilter: "blur(8px)" },
  legendTitle:  { fontSize: 10, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 },
  strip:        { padding: "8px 16px", background: "#0d1f16", borderTop: "1px solid #1e3d27", fontSize: 12, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" },
  infoWin:      { background: "#0d1f16", color: "#e2e8f0", padding: 2, maxWidth: 200 },
  infoTitle:    { fontWeight: 700, fontSize: 13, color: "#4ade80", marginBottom: 4 },
  infoMeta:     { fontSize: 12, color: "#94a3b8", marginBottom: 2 },
  loadingBox:   { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "calc(100vh - 64px)", background: "#0a1510" },
  spinner:      { width: 36, height: 36, border: "3px solid #1c3325", borderTop: "3px solid #4ade80", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
  errorBox:     { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "calc(100vh - 64px)", background: "#0a1510", gap: 10, padding: 24, textAlign: "center" },
};
