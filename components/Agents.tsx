"use client";
import { useState } from "react";

const agents: {
  icon: string;
  badge: string;
  title: string;
  desc: string;
  features: string[];
  tags: string[];
  link: string;
  color: string;
}[] = [
  {
    icon: "📊",
    badge: "Finance",
    title: "Finance Intelligent Suite",
    desc: "An AI analyst for finance teams — ask questions in plain language and get answers straight from your own financial data and policies.",
    features: [
      "Sales, revenue & profit analysis with charts",
      "Forecasts and what-if planning",
      "Compare & query uploaded documents",
      "Export results to Excel, Word or PDF",
    ],
    tags: ["Analytics", "Forecasting", "RAG"],
    link: "https://finance-intelligent-suite-production.up.railway.app/",
    color: "108,99,255",
  },
  {
    icon: "🛡️",
    badge: "Internal Audit",
    title: "Audit Intelligent Suite",
    desc: "An AI assistant for internal audit — tests full populations against your policies and SOPs and drafts evidence-based observations.",
    features: [
      "Exception testing on loans, cash, vendors & access",
      "Policy & SOP Q&A with exact clauses",
      "Document review (proposals, cash certificates)",
      "Audit register insights & repeat findings",
    ],
    tags: ["Audit Analytics", "Compliance", "Risk"],
    link: "https://audit-intelligent-suite-production.up.railway.app/",
    color: "0,212,170",
  },
];

export default function Agents() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="agents" style={{ padding: "6rem 6%", background: "var(--bg)" }}>
      <div style={{ marginBottom: "3.5rem" }}>
        <div style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "var(--accent2)", marginBottom: "1rem" }}>
          Live AI Agents
        </div>
        <h2 style={{ fontFamily: "var(--font-space)", fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 700, letterSpacing: "-0.8px", marginBottom: "1rem", lineHeight: 1.15 }}>
          Try our AI agents
        </h2>
        <p style={{ color: "var(--muted)", fontSize: "1.05rem", maxWidth: 560, lineHeight: 1.75 }}>
          Purpose-built AI agents running live today. Open a demo to see how they answer from real data, policies and documents.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "1.5rem" }}>
        {agents.map((a, i) => (
          <div
            key={a.title}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${hovered === i ? `rgba(${a.color},0.35)` : "var(--border)"}`,
              borderRadius: 18, padding: "2.2rem",
              transform: hovered === i ? "translateY(-4px)" : "none",
              transition: "border-color 0.3s, transform 0.3s",
              position: "relative", overflow: "hidden",
              display: "flex", flexDirection: "column",
            }}
          >
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 2,
              background: `linear-gradient(90deg,rgba(${a.color},1),rgba(${a.color},0.2))`,
              opacity: hovered === i ? 1 : 0.5, transition: "opacity 0.3s",
            }} />

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.3rem" }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `rgba(${a.color},0.12)`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem",
              }}>
                {a.icon}
              </div>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: "0.45rem",
                fontSize: "0.75rem", padding: "0.3rem 0.8rem", borderRadius: 100,
                background: `rgba(${a.color},0.1)`, color: `rgb(${a.color})`,
                border: `1px solid rgba(${a.color},0.25)`,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00D4AA", display: "inline-block" }} />
                Live · {a.badge}
              </span>
            </div>

            <h3 style={{ fontFamily: "var(--font-space)", fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.7rem", letterSpacing: "-0.3px" }}>
              {a.title}
            </h3>
            <p style={{ fontSize: "0.95rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "1.2rem" }}>{a.desc}</p>

            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.4rem", display: "grid", gap: "0.55rem" }}>
              {a.features.map(f => (
                <li key={f} style={{ display: "flex", gap: "0.6rem", fontSize: "0.9rem", color: "#C9C6E0", lineHeight: 1.5 }}>
                  <span style={{ color: `rgb(${a.color})`, fontWeight: 700 }}>✓</span>{f}
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.6rem" }}>
              {a.tags.map(tag => (
                <span key={tag} style={{
                  fontSize: "0.72rem", padding: "0.2rem 0.6rem", borderRadius: 6,
                  background: "rgba(108,99,255,0.1)", color: "#A09BFF",
                  border: "1px solid rgba(108,99,255,0.2)",
                }}>{tag}</span>
              ))}
            </div>

            <a href={a.link} target="_blank" rel="noopener noreferrer" style={{
              marginTop: "auto", alignSelf: "flex-start",
              background: i === 0 ? "var(--accent)" : "var(--accent2)",
              color: i === 0 ? "#fff" : "#0A0A0F",
              padding: "0.75rem 1.6rem", borderRadius: 10,
              fontSize: "0.92rem", fontWeight: 600, textDecoration: "none",
            }}>
              Open live demo →
            </a>
          </div>
        ))}
      </div>

      <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "1.8rem" }}>
        Demo access is by login — <a href="#contact" style={{ color: "var(--accent2)", textDecoration: "none" }}>contact us</a> for credentials.
        The first visit may take a few seconds while the agent wakes up.
      </p>
    </section>
  );
}
