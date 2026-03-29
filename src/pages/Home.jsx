// ============================================================
//  Home.jsx  –  EcoTrack Landing Page (India-wide statistics)
//  Place in: src/pages/Home.jsx
// ============================================================

import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";

// ── India-wide waste stats ─────────────────────────────────
const STATS = [
  { value: "150,000", unit: "tons",  label: "of waste generated across India every single day"  },
  { value: "40%",     unit: "",      label: "of collected waste goes unprocessed to landfills"   },
  { value: "77%",     unit: "only",  label: "of urban India is covered by waste collection"      },
  { value: "5%",      unit: "only",  label: "of India's plastic waste is currently recycled"     },
];

// ── Feature cards ──────────────────────────────────────────
const FEATURES = [
  {
    icon:  "📸",
    title: "Report Waste",
    desc:  "Spotted a waste dump in your city? Report it in seconds — upload a photo, drop a pin, describe the issue. Every report reaches a collector.",
    to:    "/report",
    cta:   "Make a Report",
    color: "#4ade80",
  },
  {
    icon:  "🗺️",
    title: "Live Waste Map",
    desc:  "See all reported dumps on an interactive map. Watch hotspots shrink as collectors clean them up in real time across your city.",
    to:    "/map",
    cta:   "Open Map",
    color: "#34d399",
  },
  {
    icon:  "♻️",
    title: "Awareness",
    desc:  "Learn the 3-bin system, recycling best practices, and how small daily habits compound into city-wide — and nationwide — change.",
    to:    "/awareness",
    cta:   "Start Learning",
    color: "#86efac",
  },
];

// ── India waste problem cards ──────────────────────────────
const PROBLEMS = [
  { icon: "🏚️", title: "Overflowing Landfills",  desc: "India has over 3,000 legacy dump sites. Many are dangerously beyond capacity and leaching toxins into soil and groundwater." },
  { icon: "🌊", title: "Plastic in Waterways",    desc: "India is among the world's top contributors of plastic entering the ocean — rivers like the Yamuna and Ganga carry millions of tons annually." },
  { icon: "🌿", title: "Unsegregated Waste",       desc: "Less than 20% of Indian households segregate waste at source. Mixing wet and dry makes recycling almost impossible downstream." },
  { icon: "📍", title: "Unmapped Illegal Dumps",   desc: "Thousands of illegal waste dumps across Indian cities go unreported. Collectors can't fix what they can't find — that's why EcoTrack exists." },
];

// ── How it works steps ─────────────────────────────────────
const STEPS = [
  { num: "01", title: "Citizen reports waste",   desc: "Upload photo + location. Takes 30 seconds."        },
  { num: "02", title: "Report hits the map",     desc: "Instantly visible to collectors and the community." },
  { num: "03", title: "Collector marks status",  desc: "Pending → In Progress → Cleaned."                  },
  { num: "04", title: "Map clears up",           desc: "The hotspot disappears. Data improves over time."   },
];

// ── India city waste data ──────────────────────────────────
const CITIES = [
  { city: "Delhi",     tons: "10,500", pct: 97  },
  { city: "Mumbai",    tons: "7,800",  pct: 90  },
  { city: "Bengaluru", tons: "5,000",  pct: 62  },
  { city: "Chennai",   tons: "5,400",  pct: 78  },
  { city: "Kolkata",   tons: "4,500",  pct: 75  },
  { city: "Hyderabad", tons: "4,200",  pct: 70  },
];

// ── Counter animation hook ─────────────────────────────────
function useCountUp(target, duration = 1800) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const raw = parseFloat(target.replace(/[^0-9.]/g, ""));
    const suffix = target.replace(/[0-9.,]/g, "");
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * raw);
      el.textContent = current.toLocaleString("en-IN") + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { requestAnimationFrame(step); observer.disconnect(); }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);
  return ref;
}

function AnimatedStat({ value, unit, label }) {
  const ref = useCountUp(value);
  return (
    <div className="eco-fade-up" style={{ textAlign: "center" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 4 }}>
        <span ref={ref} className="eco-stat-num">{value}</span>
        {unit && <span style={{ color: "#4ade80", fontFamily: "var(--eco-font-display)", fontWeight: 700, fontSize: 14 }}>{unit}</span>}
      </div>
      <p style={{ color: "#64748b", fontSize: 13, marginTop: 4, maxWidth: 180, margin: "4px auto 0" }}>{label}</p>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  HOME PAGE
// ══════════════════════════════════════════════════════════
export default function Home() {
  return (
    <div style={{ background: "var(--eco-bg)" }}>

      {/* ══ HERO ══════════════════════════════════════════ */}
      <section style={{
        minHeight:      "92vh",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        textAlign:      "center",
        padding:        "80px 24px",
        position:       "relative",
        overflow:       "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          <div style={{
            position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)",
            width: 600, height: 600,
            background: "radial-gradient(circle, rgba(74,222,128,0.07) 0%, transparent 70%)",
            borderRadius: "50%",
          }}/>
          <div style={{
            position: "absolute", bottom: "-10%", right: "-10%",
            width: 400, height: 400,
            background: "radial-gradient(circle, rgba(74,222,128,0.04) 0%, transparent 70%)",
            borderRadius: "50%",
          }}/>
        </div>

        <div style={{ position: "relative", maxWidth: 780 }}>
          <span className="eco-eyebrow eco-fade-up">India Waste Mapping Platform</span>

          <h1 style={{
            fontFamily:   "var(--eco-font-display)",
            fontSize:     "clamp(48px, 8vw, 88px)",
            fontWeight:   800,
            color:        "#e2e8f0",
            lineHeight:   1.05,
            letterSpacing:"-2px",
            marginBottom: 24,
          }} className="eco-fade-up">
            India generates<br />
            <span style={{ color: "#4ade80" }}>150,000 tons</span><br />
            of waste <span style={{ color: "#4ade80" }}>daily</span>.
          </h1>

          <p style={{
            fontSize:    "clamp(16px, 2vw, 20px)",
            color:       "#64748b",
            maxWidth:    560,
            margin:      "0 auto 40px",
            lineHeight:  1.7,
          }} className="eco-fade-up">
            Only <strong style={{ color: "#e2e8f0" }}>77% of urban India</strong> has waste collection.
            EcoTrack lets citizens report illegal dumps, track cleanups, and push for better
            waste management — one pin on the map at a time.
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }} className="eco-fade-up">
            <Link to="/report"    className="eco-btn-primary"  style={{ fontSize: 16, padding: "15px 32px" }}>📸 Report Waste</Link>
            <Link to="/map"       className="eco-btn-outline"  style={{ fontSize: 16, padding: "14px 32px" }}>🗺️ View Map</Link>
            <Link to="/awareness" className="eco-btn-outline"  style={{ fontSize: 16, padding: "14px 32px" }}>♻️ Awareness</Link>
          </div>
        </div>
      </section>

      <hr className="eco-divider" />

      {/* ══ STATS STRIP ═══════════════════════════════════ */}
      <section style={{ background: "#0d1f16", padding: "56px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center", marginBottom: 32 }}>
          <span className="eco-eyebrow">India by the numbers</span>
        </div>
        <div style={{
          maxWidth:            1100,
          margin:              "0 auto",
          display:             "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap:                 32,
        }}>
          {STATS.map((s) => <AnimatedStat key={s.label} {...s} />)}
        </div>
        <p style={{ textAlign: "center", color: "#2d5a3a", fontSize: 11, marginTop: 28 }}>
          Sources: Ministry of Housing &amp; Urban Affairs · CPCB Annual Report · MoEFCC 2023
        </p>
      </section>

      <hr className="eco-divider" />

      {/* ══ WASTE PROBLEM ═════════════════════════════════ */}
      <section className="eco-section">
        <div style={{ maxWidth: 700, marginBottom: 56 }}>
          <span className="eco-eyebrow">The Problem</span>
          <h2 className="eco-heading">
            India's waste crisis<br />is <span>visible</span> — and solvable.
          </h2>
          <p style={{ color: "#64748b", marginTop: 16, fontSize: 17, lineHeight: 1.8 }}>
            India is the world's third-largest generator of solid waste, producing over
            <strong style={{ color: "#e2e8f0" }}> 150,000 tons daily</strong>. Urban populations
            are growing faster than waste infrastructure can keep up. The result: overflowing
            landfills, burning dump sites, plastic-choked rivers, and millions of people living
            near unmanaged waste. EcoTrack connects citizens directly with collectors — turning
            ignored dumps into tracked, time-stamped, actionable reports.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {PROBLEMS.map((item, i) => (
            <div key={item.title} className="eco-card eco-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <span style={{ fontSize: 28, display: "block", marginBottom: 10 }}>{item.icon}</span>
              <h3 style={{ fontFamily: "var(--eco-font-display)", fontWeight: 700, fontSize: 16, color: "#e2e8f0", marginBottom: 6 }}>
                {item.title}
              </h3>
              <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="eco-divider" />

      {/* ══ CITY COMPARISON ═══════════════════════════════ */}
      <section className="eco-section" style={{ background: "#0d1f16" }}>
        <span className="eco-eyebrow">City-wise snapshot</span>
        <h2 className="eco-heading" style={{ marginBottom: 8 }}>
          How India's <span>major cities</span> compare.
        </h2>
        <p style={{ color: "#64748b", marginBottom: 40, fontSize: 15 }}>
          Daily waste generation and collection efficiency across India's biggest metros.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {CITIES.map((c, i) => (
            <div key={c.city} className="eco-fade-up" style={{
              display:             "grid",
              gridTemplateColumns: "120px 1fr 80px",
              alignItems:          "center",
              gap:                 16,
              padding:             "14px 20px",
              background:          "#111f15",
              border:              "1px solid #1e3d27",
              borderRadius:        12,
              animationDelay:      `${i * 0.07}s`,
            }}>
              <span style={{ fontFamily: "var(--eco-font-display)", fontWeight: 700, fontSize: 15, color: "#e2e8f0" }}>{c.city}</span>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 11, color: "#64748b" }}>{c.tons} tons/day</span>
                  <span style={{ fontSize: 11, color: c.pct >= 80 ? "#4ade80" : c.pct >= 70 ? "#fbbf24" : "#ef4444", fontWeight: 700 }}>
                    {c.pct}% collected
                  </span>
                </div>
                <div style={{ height: 6, background: "#1e3d27", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{
                    height:     "100%",
                    width:      `${c.pct}%`,
                    background: c.pct >= 80 ? "#4ade80" : c.pct >= 70 ? "#fbbf24" : "#ef4444",
                    borderRadius: 4,
                  }}/>
                </div>
              </div>
              <span style={{
                textAlign:  "center",
                fontSize:   11,
                fontWeight: 700,
                padding:    "3px 10px",
                borderRadius: 20,
                color:      c.pct >= 80 ? "#4ade80" : c.pct >= 70 ? "#fbbf24" : "#ef4444",
                background: c.pct >= 80 ? "#4ade8015" : c.pct >= 70 ? "#fbbf2415" : "#ef444415",
                border:     `1px solid ${c.pct >= 80 ? "#4ade8040" : c.pct >= 70 ? "#fbbf2440" : "#ef444440"}`,
              }}>
                {c.pct >= 80 ? "Good" : c.pct >= 70 ? "Fair" : "Low"}
              </span>
            </div>
          ))}
        </div>
        <p style={{ color: "#2d5a3a", fontSize: 11, marginTop: 16 }}>
          Source: CPCB Solid Waste Management Annual Report 2022–23
        </p>
      </section>

      <hr className="eco-divider" />

      {/* ══ FEATURES ══════════════════════════════════════ */}
      <section className="eco-section">
        <span className="eco-eyebrow">What EcoTrack does</span>
        <h2 className="eco-heading" style={{ marginBottom: 48 }}>
          Three things.<br /><span>One mission.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="eco-fade-up"
              style={{
                background:    "#0d1f16",
                border:        "1px solid #1e3d27",
                borderRadius:  20,
                padding:       "32px 28px",
                display:       "flex",
                flexDirection: "column",
                animationDelay:`${i * 0.12}s`,
                transition:    "transform 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#4ade80"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#1e3d27"}
            >
              <span style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</span>
              <h3 style={{ fontFamily: "var(--eco-font-display)", fontWeight: 800, fontSize: 22, color: "#e2e8f0", marginBottom: 12 }}>
                {f.title}
              </h3>
              <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, flex: 1 }}>{f.desc}</p>
              <Link to={f.to} style={{
                marginTop: 24, display: "inline-flex", alignItems: "center", gap: 6,
                fontFamily: "var(--eco-font-display)", fontWeight: 700, fontSize: 14,
                color: f.color, textDecoration: "none",
              }}>
                {f.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <hr className="eco-divider" />

      {/* ══ HOW IT WORKS ══════════════════════════════════ */}
      <section className="eco-section" style={{ background: "#0d1f16" }}>
        <span className="eco-eyebrow">How it works</span>
        <h2 className="eco-heading" style={{ marginBottom: 48 }}>
          Simple steps.<br /><span>Real impact.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
          {STEPS.map((step, i) => (
            <div key={step.num} className="eco-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div style={{ fontFamily: "var(--eco-font-display)", fontSize: 48, fontWeight: 800, color: "#1e3d27", lineHeight: 1, marginBottom: 12 }}>
                {step.num}
              </div>
              <h3 style={{ fontFamily: "var(--eco-font-display)", fontWeight: 700, fontSize: 17, color: "#e2e8f0", marginBottom: 8 }}>
                {step.title}
              </h3>
              <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="eco-divider" />

      {/* ══ DID YOU KNOW ══════════════════════════════════ */}
      <section style={{ background: "#111f15", borderTop: "1px solid #1e3d27", borderBottom: "1px solid #1e3d27", padding: "48px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="eco-eyebrow" style={{ display: "block", marginBottom: 24 }}>Did you know?</span>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {[
              { stat: "1 in 5",  fact: "Indians lives within 1 km of an unmanaged landfill or open dump site."             },
              { stat: "₹1 Lakh", fact: "crore — estimated annual economic loss due to poor solid waste management in India." },
              { stat: "3,000+",  fact: "legacy dump sites across India, most with no lining to prevent groundwater contamination." },
              { stat: "2041",    fact: "projected year India runs out of available land for landfilling at the current rate."      },
            ].map((d) => (
              <div key={d.fact} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <span style={{ fontFamily: "var(--eco-font-display)", fontSize: 22, fontWeight: 800, color: "#4ade80", flexShrink: 0, lineHeight: 1.2 }}>
                  {d.stat}
                </span>
                <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>{d.fact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ════════════════════════════════════ */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "var(--eco-bg)" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 className="eco-heading" style={{ marginBottom: 16 }}>
            Ready to make<br /><span>India cleaner?</span>
          </h2>
          <p style={{ color: "#64748b", marginBottom: 32, fontSize: 16 }}>
            It starts with one report. One pin on the map. One community that cares.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/report"    className="eco-btn-primary">📸 Report a Dump</Link>
            <Link to="/awareness" className="eco-btn-outline">♻️ Learn to Segregate</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
