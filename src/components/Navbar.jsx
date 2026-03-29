// ============================================================
//  Navbar.jsx  –  EcoTrack Navigation
//  Place in: src/components/Navbar.jsx
// ============================================================

import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { to: "/",          label: "Home"      },
  { to: "/report",    label: "Report"    },
  { to: "/map",       label: "Map"       },
  { to: "/collector", label: "Dashboard" },
  { to: "/awareness", label: "Awareness" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const location = useLocation();

  useEffect(() => { setMenuOpen(false); }, [location]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header style={{
      position:      "sticky",
      top:           0,
      zIndex:        100,
      background:    scrolled ? "rgba(11,26,15,0.97)" : "rgba(11,26,15,0.85)",
      backdropFilter:"blur(12px)",
      borderBottom:  scrolled ? "1px solid #1e3d27" : "1px solid transparent",
      transition:    "all 0.3s",
    }}>
      <nav style={{
        maxWidth:       1100,
        margin:         "0 auto",
        padding:        "0 16px",
        height:         64,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
      }}>

        {/* Logo */}
        <NavLink to="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
          <div style={{
            width: 30, height: 30, background: "#4ade80", borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0,
          }}>🌍</div>
          <span style={{ fontFamily: "var(--eco-font-display, 'Syne', sans-serif)", fontWeight: 800, fontSize: 18, color: "#4ade80", letterSpacing: "-0.5px" }}>
            EcoTrack
          </span>
        </NavLink>

        {/* Desktop links */}
        <ul style={{ display: "flex", listStyle: "none", gap: 2, alignItems: "center" }} className="eco-nav-desktop">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                style={({ isActive }) => ({
                  padding:        "6px 12px",
                  borderRadius:   20,
                  fontFamily:     "var(--eco-font-display, 'Syne', sans-serif)",
                  fontSize:       13,
                  fontWeight:     600,
                  color:          isActive ? "#0b1a0f" : "#94a3b8",
                  background:     isActive ? "#4ade80" : "transparent",
                  textDecoration: "none",
                  transition:     "all 0.15s",
                  display:        "block",
                })}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Report CTA */}
        <NavLink
          to="/report"
          className="eco-nav-cta"
          style={{
            padding:        "8px 16px",
            background:     "#4ade80",
            color:          "#0b1a0f",
            borderRadius:   20,
            fontFamily:     "var(--eco-font-display, 'Syne', sans-serif)",
            fontSize:       13,
            fontWeight:     700,
            textDecoration: "none",
          }}
        >
          + Report
        </NavLink>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="eco-hamburger"
          aria-label="Menu"
          style={{
            display:    "none",
            background: "none",
            border:     "none",
            cursor:     "pointer",
            color:      "#4ade80",
            fontSize:   22,
            padding:    8,
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "#0d1f16", borderTop: "1px solid #1e3d27", padding: "12px 16px 20px" }}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              style={({ isActive }) => ({
                display:        "block",
                padding:        "11px 0",
                borderBottom:   "1px solid #1e3d27",
                fontFamily:     "var(--eco-font-display, 'Syne', sans-serif)",
                fontWeight:     600,
                fontSize:       15,
                color:          isActive ? "#4ade80" : "#94a3b8",
                textDecoration: "none",
              })}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/report"
            style={{
              display:        "block",
              marginTop:      14,
              padding:        "12px 0",
              background:     "#4ade80",
              color:          "#0b1a0f",
              borderRadius:   12,
              fontFamily:     "var(--eco-font-display, 'Syne', sans-serif)",
              fontWeight:     700,
              fontSize:       14,
              textAlign:      "center",
              textDecoration: "none",
            }}
          >
            + Report Waste
          </NavLink>
        </div>
      )}

      <style>{`
        @media (max-width: 700px) {
          .eco-nav-desktop { display: none !important; }
          .eco-nav-cta     { display: none !important; }
          .eco-hamburger   { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
