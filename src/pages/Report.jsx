// ============================================================
//  Report.jsx — EcoTrack Report Waste Page
//  Place in: src/pages/Report.jsx
//  Reads/writes via ReportsContext (shared with all teammates)
// ============================================================

import { useState } from "react";
import { useReports } from "../context/ReportsContext";

const STATUS_CFG = {
  Pending:       { color: "#f59e0b", bg: "#f59e0b18", label: "🟡 Pending"     },
  "In Progress": { color: "#60a5fa", bg: "#60a5fa18", label: "🔵 In Progress" },
  Cleaned:       { color: "#4ade80", bg: "#4ade8018", label: "🟢 Cleaned"     },
};

export default function Report() {
  const { reports, totalPoints, submitReport } = useReports();

  const [form, setForm]             = useState({ imagePreview: null, location: "", description: "" });
  const [submitted, setSubmitted]   = useState(false);
  const [pointsFlash, setFlash]     = useState(false);
  const [filter, setFilter]         = useState("All");

  // ── Image upload ────────────────────────────────────────
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm((f) => ({ ...f, imagePreview: reader.result }));
    reader.readAsDataURL(file);
  };

  // ── Submit ───────────────────────────────────────────────
  const handleSubmit = () => {
    if (!form.location.trim() || !form.description.trim()) return;
    submitReport({ location: form.location, description: form.description, image: form.imagePreview });
    setForm({ imagePreview: null, location: "", description: "" });
    setSubmitted(true);
    setFlash(true);
    setTimeout(() => setSubmitted(false), 3000);
    setTimeout(() => setFlash(false), 1500);
  };

  const canSubmit = form.location.trim() && form.description.trim();
  const filtered  = filter === "All" ? reports : reports.filter((r) => r.status === filter);

  return (
    <div style={s.page}>

      {/* ── Points badge (sticky top-right) ── */}
      <div style={{ ...s.pointsBadge, ...(pointsFlash ? s.pointsFlash : {}) }}>
        ⚡ <strong style={{ color: "#4ade80" }}>{totalPoints}</strong> pts
      </div>

      <div style={s.container}>

        {/* ── Page heading ── */}
        <div style={s.titleBlock}>
          <span style={s.eyebrow}>EcoTrack India</span>
          <h1 style={s.title}>Report Waste</h1>
          <p style={s.subtitle}>Spot it. Pin it. Make it disappear.</p>
        </div>

        {/* ── Success toast ── */}
        {submitted && (
          <div style={s.toast}>
            ✅ Report submitted! <span style={s.toastPts}>+10 pts earned 🎉</span>
          </div>
        )}

        {/* ── Form card ── */}
        <div style={s.card}>
          <h2 style={s.cardTitle}>New Report</h2>

          {/* Image upload */}
          <div style={s.fieldGroup}>
            <span style={s.fieldLabel}>📸 Photo (optional)</span>
            <label style={s.uploadBox}>
              {form.imagePreview
                ? <img src={form.imagePreview} alt="preview" style={s.preview} />
                : (
                  <div style={s.uploadInner}>
                    <span style={{ fontSize: 28 }}>📷</span>
                    <span style={s.uploadHint}>Tap to upload waste photo</span>
                  </div>
                )
              }
              <input type="file" accept="image/*" onChange={handleImage} style={s.fileInput} />
            </label>
          </div>

          {/* Location */}
          <div style={s.fieldGroup}>
            <span style={s.fieldLabel}>📍 Location *</span>
            <input
              type="text"
              placeholder="e.g. MG Road, Bengaluru"
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              style={s.input}
            />
          </div>

          {/* Description */}
          <div style={s.fieldGroup}>
            <span style={s.fieldLabel}>📝 Description *</span>
            <textarea
              placeholder="What kind of waste? How much? Describe what you see..."
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              style={s.textarea}
              rows={3}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            style={{ ...s.submitBtn, opacity: canSubmit ? 1 : 0.45, cursor: canSubmit ? "pointer" : "not-allowed" }}
          >
            Submit Report →
          </button>
        </div>

        {/* ── Status tracker ── */}
        <div style={s.card}>
          <h2 style={s.cardTitle}>Status Tracker</h2>

          {/* Filters */}
          <div style={s.filterRow}>
            {["All", "Pending", "In Progress", "Cleaned"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  ...s.filterPill,
                  background: filter === f ? "#4ade80" : "transparent",
                  color:      filter === f ? "#0b1a0f"  : "#64748b",
                  border:     `1px solid ${filter === f ? "#4ade80" : "#1e3d27"}`,
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Report list */}
          <div style={s.list}>
            {filtered.length === 0 && (
              <p style={{ textAlign: "center", color: "#64748b", padding: "20px 0", fontSize: 13 }}>
                No reports yet.
              </p>
            )}
            {filtered.map((r) => {
              const cfg = STATUS_CFG[r.status];
              return (
                <div key={r.id} style={s.reportRow}>
                  {r.image && <img src={r.image} alt="waste" style={s.reportImg} />}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={s.reportLoc}>📍 {r.location}</p>
                    <p style={s.reportDesc}>{r.description}</p>
                    <div style={s.reportFooter}>
                      <span style={{ ...s.statusPill, color: cfg.color, background: cfg.bg }}>
                        {cfg.label}
                      </span>
                      <span style={s.pts}>⚡ +{r.points} pts</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Points card ── */}
        <div style={s.rewardCard}>
          <div>
            <p style={s.rewardLabel}>Your Eco Points</p>
            <p style={s.rewardPts}>{totalPoints} pts</p>
            <p style={s.rewardSub}>Keep reporting to level up 🌱</p>
          </div>
          <span style={{ fontSize: 44 }}>🏆</span>
        </div>

      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────
// Dark theme matching the rest of EcoTrack, mobile-first sizing
const s = {
  page:        { minHeight: "100vh", background: "#0a1510", fontFamily: "var(--eco-font-body, 'DM Sans', sans-serif)", color: "#e2e8f0", paddingBottom: 48 },
  pointsBadge: { position: "fixed", top: 72, right: 16, zIndex: 99, background: "#0d1f16", border: "1.5px solid #1e3d27", borderRadius: 20, padding: "6px 14px", fontSize: 13, display: "flex", alignItems: "center", gap: 6, transition: "transform 0.3s, border-color 0.3s" },
  pointsFlash: { borderColor: "#4ade80", transform: "scale(1.1)" },
  container:   { maxWidth: 560, margin: "0 auto", padding: "24px 16px" },
  titleBlock:  { marginBottom: 24 },
  eyebrow:     { fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#4ade80", display: "block", marginBottom: 6 },
  title:       { fontSize: "clamp(22px, 6vw, 28px)", fontWeight: 800, fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", color: "#e2e8f0", margin: "0 0 4px" },
  subtitle:    { fontSize: 13, color: "#64748b", margin: 0 },
  toast:       { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, background: "#22c55e18", border: "1.5px solid #22c55e40", borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: 13, fontWeight: 600, color: "#4ade80" },
  toastPts:    { marginLeft: "auto", background: "#22c55e22", borderRadius: 8, padding: "2px 10px", fontSize: 12 },
  card:        { background: "#0d1f16", border: "1px solid #1e3d27", borderRadius: 16, padding: "20px 16px", marginBottom: 16 },
  cardTitle:   { fontSize: 15, fontWeight: 700, fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", color: "#4ade80", margin: "0 0 16px" },
  fieldGroup:  { marginBottom: 14 },
  fieldLabel:  { display: "block", fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 6 },
  uploadBox:   { display: "flex", alignItems: "center", justifyContent: "center", border: "2px dashed #1e3d27", borderRadius: 12, minHeight: 100, cursor: "pointer", overflow: "hidden", position: "relative", background: "#111f15" },
  uploadInner: { display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: 16 },
  uploadHint:  { fontSize: 12, color: "#64748b" },
  preview:     { width: "100%", maxHeight: 180, objectFit: "cover" },
  fileInput:   { position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" },
  input:       { width: "100%", background: "#111f15", border: "1.5px solid #1e3d27", borderRadius: 10, padding: "10px 12px", fontSize: 14, color: "#e2e8f0", outline: "none", fontFamily: "inherit" },
  textarea:    { width: "100%", background: "#111f15", border: "1.5px solid #1e3d27", borderRadius: 10, padding: "10px 12px", fontSize: 14, color: "#e2e8f0", outline: "none", resize: "vertical", fontFamily: "inherit" },
  submitBtn:   { width: "100%", padding: "12px 0", background: "#4ade80", color: "#0b1a0f", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 800, fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", marginTop: 4 },
  filterRow:   { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 },
  filterPill:  { borderRadius: 20, padding: "5px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontFamily: "inherit" },
  list:        { display: "flex", flexDirection: "column", gap: 10 },
  reportRow:   { display: "flex", gap: 10, alignItems: "flex-start", background: "#111f15", borderRadius: 10, padding: 12, border: "1px solid #1e3d27" },
  reportImg:   { width: 52, height: 52, borderRadius: 8, objectFit: "cover", flexShrink: 0 },
  reportLoc:   { fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 2 },
  reportDesc:  { fontSize: 12, color: "#64748b", marginBottom: 8, wordBreak: "break-word", lineHeight: 1.5 },
  reportFooter:{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  statusPill:  { display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700 },
  pts:         { fontSize: 11, fontWeight: 700, color: "#4ade80", marginLeft: "auto" },
  rewardCard:  { display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0d1f16", border: "1px solid #1e3d27", borderRadius: 16, padding: "20px 20px" },
  rewardLabel: { fontSize: 12, color: "#64748b", marginBottom: 4 },
  rewardPts:   { fontSize: 28, fontWeight: 800, fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", color: "#4ade80", letterSpacing: "-1px" },
  rewardSub:   { fontSize: 12, color: "#64748b", marginTop: 4 },
};
