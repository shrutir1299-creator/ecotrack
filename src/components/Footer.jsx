// ============================================================
//  Footer.jsx  –  EcoTrack Footer
//  Place in: src/components/Footer.jsx
// ============================================================

import { NavLink } from "react-router-dom";

const FOOTER_LINKS = [
  { to: "/",          label: "Home"      },
  { to: "/report",    label: "Report"    },
  { to: "/map",       label: "Map"       },
  { to: "/collector", label: "Dashboard" },
  { to: "/awareness", label: "Awareness" },
];

// India-wide stats
const STATS = [
  { value: "1,50,000", label: "tons of waste generated in India daily" },
  { value: "77%",      label: "urban collection coverage"              },
  { value: "5%",       label: "plastic waste recycled — let's improve" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0d1f16", borderTop: "1px solid #1e3d27" }}>

      {/* Stats strip */}
      <div style={{ borderBottom: "1px solid #1e3d27", padding: "24px 16px" }}>
        <div style={{
          maxWidth:            1100,
          margin:              "0 auto",
          display:             "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap:                 20,
          textAlign:           "center",
        }}>
          {STATS.map((s) => (
            <div key={s.label}>
              <p style={{ fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", fontSize: 22, fontWeight: 800, color: "#4ade80", margin: "0 0 3px" }}>
                {s.value}
              </p>
              <p style={{ fontSize: 11, color: "#64748b" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div style={{
        maxWidth: 1100,
        margin:   "0 auto",
        padding:  "28px 16px 20px",
        display:  "grid",
        gridTemplateColumns: "1fr auto",
        gap:      32,
        alignItems:"start",
        flexWrap: "wrap",
      }}>

        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 26, height: 26, background: "#4ade80", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🌍</div>
            <span style={{ fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", fontWeight: 800, fontSize: 16, color: "#4ade80" }}>EcoTrack</span>
          </div>
          <p style={{ color: "#64748b", fontSize: 12, maxWidth: 280, lineHeight: 1.7 }}>
            A community-powered waste mapping &amp; awareness platform for India.
            Built to make every report count.
          </p>
          <p style={{ color: "#2d5a3a", fontSize: 11, marginTop: 12 }}>
            Data: Ministry of Housing &amp; Urban Affairs · CPCB · MoEFCC 2023
          </p>
        </div>

        {/* Nav */}
        <nav>
          <p style={{ fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#2d5a3a", marginBottom: 12 }}>
            Navigate
          </p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
            {FOOTER_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  style={({ isActive }) => ({
                    fontSize:       12,
                    fontWeight:     600,
                    color:          isActive ? "#4ade80" : "#64748b",
                    textDecoration: "none",
                    fontFamily:     "var(--eco-font-display, 'Syne', sans-serif)",
                  })}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid #1e3d27", padding: "12px 16px", textAlign: "center" }}>
        <p style={{ color: "#334155", fontSize: 11 }}>
          © {new Date().getFullYear()} EcoTrack India · Made with 💚 for a cleaner India
        </p>
      </div>
    </footer>
  );
}
