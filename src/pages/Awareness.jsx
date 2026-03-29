// ============================================================
//  Awareness.jsx  –  EcoTrack Awareness Page (India-wide)
//  Place in: src/pages/Awareness.jsx
// ============================================================

import { useState } from "react";
import { Link } from "react-router-dom";

const BINS = [
  {
    color: "#22c55e", bg: "#22c55e12", border: "#22c55e35",
    label: "Green Bin", type: "Wet Waste", icon: "🌿",
    desc: "All biodegradable, compostable waste from your kitchen and garden.",
    examples: ["Vegetable & fruit peels", "Cooked food leftovers", "Tea bags & coffee grounds", "Eggshells", "Garden leaves & flowers"],
    avoid: ["Plastic bags", "Sanitary waste", "Diapers"],
    tip: "Wet waste becomes compost in 40–60 days. Use it for your plants!",
  },
  {
    color: "#3b82f6", bg: "#3b82f612", border: "#3b82f635",
    label: "Blue Bin", type: "Dry Waste", icon: "♻️",
    desc: "Clean, dry materials that can be recycled or sold to kabadiwallas.",
    examples: ["Paper, newspapers, cardboard", "Plastic bottles & containers", "Glass bottles & jars", "Metal cans & foil", "Tetra paks & cartons"],
    avoid: ["Soiled paper", "Broken glass (wrap separately)", "Wet items"],
    tip: "Rinse containers before putting them in the blue bin — contamination ruins recyclables.",
  },
  {
    color: "#ef4444", bg: "#ef444412", border: "#ef444435",
    label: "Red Bin", type: "Hazardous / Reject", icon: "⚠️",
    desc: "Items that are harmful to handle or cannot be recycled without special treatment.",
    examples: ["Sanitary napkins & diapers", "Medicines & syringes", "Batteries & bulbs", "E-waste (old electronics)", "Paint cans & chemicals"],
    avoid: ["Do not mix with any other waste"],
    tip: "Never throw batteries or medicines in regular bins — they leach toxins into soil and water.",
  },
];

const RECYCLING_TIPS = [
  { icon: "🧴", title: "Rinse before recycling",       desc: "Residue inside bottles contaminates entire batches at recycling plants." },
  { icon: "📦", title: "Break down cardboard",          desc: "Flat boxes take 5× less space in bins and trucks." },
  { icon: "🛍️", title: "Say no to single-use plastic", desc: "One cloth bag replaces ~500 plastic bags over its lifetime." },
  { icon: "🔋", title: "Drop e-waste at camps",         desc: "Batteries contain heavy metals. Look for e-waste collection drives in your city." },
  { icon: "🧃", title: "Crush before you throw",        desc: "Crushed cans and bottles save space — more collected per trip." },
  { icon: "📰", title: "Stack paper neatly",            desc: "Tied bundles are paid more by kabadiwallas than loose paper." },
];

const PRACTICES = [
  {
    category: "At Home", icon: "🏠",
    items: [
      "Keep 3 bins in your kitchen — start today",
      "Compost wet waste in a small pot with soil",
      "Use reusable water bottles and steel tiffins",
      "Buy loose groceries instead of packaged",
      "Refuse thermal paper receipts at shops",
    ],
  },
  {
    category: "In Your Community", icon: "🏘️",
    items: [
      "Report illegal dumps on EcoTrack immediately",
      "Organise a monthly clean-up with your neighbours",
      "Pressure your apartment to set up 3-bin collection",
      "Share segregation guides in your WhatsApp groups",
      "Donate usable items to NGOs before discarding",
    ],
  },
  {
    category: "At School / College", icon: "🎓",
    items: [
      "Start a Green Club and maintain 3-bin stations",
      "Run a 'Zero Waste Day' challenge once a month",
      "Collect and sell dry waste — fund green initiatives",
      "Educate younger students on the 3-bin system",
      "Track your institution's waste reduction over time",
    ],
  },
];

const QUIZ = [
  { q: "Where does a banana peel go?",   options: ["Green 🟢", "Blue 🔵", "Red 🔴"], correct: 0, explain: "Banana peels are biodegradable — Green bin." },
  { q: "Where do old batteries go?",     options: ["Green 🟢", "Blue 🔵", "Red 🔴"], correct: 2, explain: "Batteries are hazardous — Red bin, or a collection camp." },
  { q: "A rinsed plastic bottle goes…",  options: ["Green 🟢", "Blue 🔵", "Red 🔴"], correct: 1, explain: "Clean dry plastic is recyclable — Blue bin ✓" },
  { q: "Used sanitary pads go in…",      options: ["Green 🟢", "Blue 🔵", "Red 🔴"], correct: 2, explain: "Sanitary waste is reject/hazardous — Red bin. Wrap in newspaper first." },
];

export default function Awareness() {
  const [expandedBin, setExpandedBin] = useState(null);
  const [quizIndex,   setQuizIndex]   = useState(0);
  const [selected,    setSelected]    = useState(null);
  const [score,       setScore]       = useState(0);
  const [quizDone,    setQuizDone]    = useState(false);

  const current = QUIZ[quizIndex];

  const handleAnswer = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === current.correct) setScore((s) => s + 1);
  };

  const nextQ = () => {
    if (quizIndex + 1 >= QUIZ.length) setQuizDone(true);
    else { setQuizIndex((i) => i + 1); setSelected(null); }
  };

  const resetQuiz = () => { setQuizIndex(0); setSelected(null); setScore(0); setQuizDone(false); };

  return (
    <div style={{ background: "var(--eco-bg)" }}>

      {/* ── Hero ── */}
      <section style={{ padding: "56px 16px 44px", textAlign: "center", background: "#0d1f16", borderBottom: "1px solid #1e3d27" }}>
        <span className="eco-eyebrow">Awareness Hub</span>
        <h1 className="eco-heading" style={{ marginBottom: 12 }}>Segregate. Recycle.<br /><span>Sustain.</span></h1>
        <p style={{ color: "#64748b", maxWidth: 480, margin: "0 auto", fontSize: 14, lineHeight: 1.7 }}>
          Most waste problems start at the bin. Learn the 3-bin system, recycling tips,
          and daily habits that make a real difference across India.
        </p>
      </section>

      {/* ── 3-Bin System ── */}
      <section className="eco-section">
        <span className="eco-eyebrow">The 3-Bin System</span>
        <h2 className="eco-heading" style={{ marginBottom: 6 }}>Know your <span>bins</span>.</h2>
        <p style={{ color: "#64748b", marginBottom: 32, fontSize: 13 }}>Tap any bin to expand it.</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {BINS.map((bin) => {
            const open = expandedBin === bin.label;
            return (
              <div
                key={bin.label}
                onClick={() => setExpandedBin(open ? null : bin.label)}
                style={{
                  background:  bin.bg,
                  border:      `1.5px solid ${open ? bin.color : bin.border}`,
                  borderRadius: 16,
                  padding:     "20px 16px",
                  cursor:      "pointer",
                  transition:  "border-color 0.2s, transform 0.2s",
                  transform:   open ? "translateY(-2px)" : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 42, height: 42, background: bin.color + "22", border: `2px solid ${bin.color}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                    {bin.icon}
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--eco-font-display)", fontWeight: 800, fontSize: 16, color: bin.color, margin: 0 }}>{bin.label}</p>
                    <p style={{ fontSize: 11, color: "#64748b", margin: 0 }}>{bin.type}</p>
                  </div>
                  <span style={{ marginLeft: "auto", color: bin.color, fontSize: 18, transform: open ? "rotate(90deg)" : "none", transition: "transform 0.2s", display: "inline-block" }}>›</span>
                </div>
                <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.5 }}>{bin.desc}</p>

                {open && (
                  <div style={{ marginTop: 14 }}>
                    <p style={{ fontSize: 10, fontWeight: 700, color: bin.color, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>✓ What goes in</p>
                    <ul style={{ listStyle: "none", marginBottom: 12 }}>
                      {bin.examples.map((ex) => (
                        <li key={ex} style={{ color: "#94a3b8", fontSize: 12, padding: "4px 0", borderBottom: `1px solid ${bin.border}`, display: "flex", gap: 6 }}>
                          <span style={{ color: bin.color }}>·</span>{ex}
                        </li>
                      ))}
                    </ul>
                    <p style={{ fontSize: 10, fontWeight: 700, color: "#ef4444", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>✗ Avoid</p>
                    <ul style={{ listStyle: "none", marginBottom: 12 }}>
                      {bin.avoid.map((av) => (
                        <li key={av} style={{ color: "#94a3b8", fontSize: 12, padding: "4px 0", display: "flex", gap: 6 }}>
                          <span style={{ color: "#ef4444" }}>·</span>{av}
                        </li>
                      ))}
                    </ul>
                    <div style={{ background: bin.color + "12", border: `1px solid ${bin.color}28`, borderRadius: 8, padding: "10px 12px", fontSize: 12, color: bin.color }}>
                      💡 {bin.tip}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <hr className="eco-divider" />

      {/* ── Recycling Tips ── */}
      <section className="eco-section" style={{ background: "#0d1f16" }}>
        <span className="eco-eyebrow">Recycling Tips</span>
        <h2 className="eco-heading" style={{ marginBottom: 32 }}>Recycle <span>right</span>.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {RECYCLING_TIPS.map((tip, i) => (
            <div key={tip.title} className="eco-card eco-fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
              <span style={{ fontSize: 24, display: "block", marginBottom: 8 }}>{tip.icon}</span>
              <h3 style={{ fontFamily: "var(--eco-font-display)", fontWeight: 700, fontSize: 14, color: "#e2e8f0", marginBottom: 5 }}>{tip.title}</h3>
              <p style={{ color: "#64748b", fontSize: 12, lineHeight: 1.6 }}>{tip.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="eco-divider" />

      {/* ── Sustainability Practices ── */}
      <section className="eco-section">
        <span className="eco-eyebrow">Sustainability Practices</span>
        <h2 className="eco-heading" style={{ marginBottom: 32 }}>Where you can <span>act</span>.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {PRACTICES.map((p) => (
            <div key={p.category} className="eco-card">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 20 }}>{p.icon}</span>
                <h3 style={{ fontFamily: "var(--eco-font-display)", fontWeight: 800, fontSize: 16, color: "#4ade80" }}>{p.category}</h3>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                {p.items.map((item) => (
                  <li key={item} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>
                    <span style={{ color: "#4ade80", fontWeight: 700, flexShrink: 0 }}>✓</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <hr className="eco-divider" />

      {/* ── Quiz ── */}
      <section className="eco-section" style={{ background: "#0d1f16" }}>
        <span className="eco-eyebrow">Test Yourself</span>
        <h2 className="eco-heading" style={{ marginBottom: 6 }}>Which <span>bin</span> is it?</h2>
        <p style={{ color: "#64748b", marginBottom: 32, fontSize: 13 }}>Quick 4-question quiz on waste segregation.</p>

        <div style={{ maxWidth: 560, background: "#111f15", border: "1px solid #1e3d27", borderRadius: 16, padding: "24px 20px" }}>
          {!quizDone ? (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: "#64748b" }}>Question {quizIndex + 1} of {QUIZ.length}</span>
                <span style={{ fontSize: 11, color: "#4ade80", fontWeight: 700 }}>Score: {score}</span>
              </div>
              <div style={{ height: 3, background: "#1e3d27", borderRadius: 4, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(quizIndex / QUIZ.length) * 100}%`, background: "#4ade80", borderRadius: 4, transition: "width 0.4s" }} />
              </div>

              <h3 style={{ fontFamily: "var(--eco-font-display)", fontWeight: 700, fontSize: 17, color: "#e2e8f0", marginBottom: 18 }}>{current.q}</h3>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
                {current.options.map((opt, idx) => {
                  const isCorrect  = idx === current.correct;
                  const isSelected = idx === selected;
                  let bg = "transparent", border = "#1e3d27", color = "#94a3b8";
                  if (selected !== null) {
                    if (isCorrect)       { bg = "#22c55e12"; border = "#22c55e"; color = "#4ade80"; }
                    else if (isSelected) { bg = "#ef444412"; border = "#ef4444"; color = "#fca5a5"; }
                  }
                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(idx)}
                      disabled={selected !== null}
                      style={{
                        padding: "11px 14px", background: bg, border: `1.5px solid ${border}`,
                        borderRadius: 10, color, fontFamily: "inherit", fontSize: 13,
                        textAlign: "left", cursor: selected !== null ? "default" : "pointer",
                        transition: "all 0.15s", fontWeight: isSelected || (selected !== null && isCorrect) ? 700 : 400,
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <>
                  <div style={{ background: "#22c55e0e", border: "1px solid #22c55e25", borderRadius: 8, padding: "10px 12px", fontSize: 12, color: "#94a3b8", lineHeight: 1.6, marginBottom: 14 }}>
                    {selected === current.correct ? "✅ " : "❌ "}{current.explain}
                  </div>
                  <button onClick={nextQ} className="eco-btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    {quizIndex + 1 >= QUIZ.length ? "See Results" : "Next →"}
                  </button>
                </>
              )}
            </>
          ) : (
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: 44, display: "block", marginBottom: 12 }}>
                {score === QUIZ.length ? "🏆" : score >= 2 ? "🌿" : "📚"}
              </span>
              <p style={{ fontFamily: "var(--eco-font-display)", fontWeight: 800, fontSize: 26, color: "#4ade80", marginBottom: 6 }}>{score} / {QUIZ.length}</p>
              <p style={{ color: "#94a3b8", fontSize: 13, marginBottom: 22 }}>
                {score === QUIZ.length ? "Perfect! You're a waste segregation expert 🌱" : score >= 2 ? "Good! Review the bins above and try again." : "Keep reading — you'll get it! ♻️"}
              </p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={resetQuiz} className="eco-btn-primary">Try Again</button>
                <Link to="/report" className="eco-btn-outline">Report Waste</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <hr className="eco-divider" />

      {/* ── CTA ── */}
      <section style={{ padding: "60px 16px", textAlign: "center" }}>
        <h2 className="eco-heading" style={{ marginBottom: 12 }}>Now you know — <span>take action</span>.</h2>
        <p style={{ color: "#64748b", marginBottom: 28, fontSize: 14 }}>Start segregating. Report a dump. Be the reason the map gets cleaner.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/report" className="eco-btn-primary">📸 Report Waste</Link>
          <Link to="/map"    className="eco-btn-outline">🗺️ View Map</Link>
        </div>
      </section>
    </div>
  );
}
