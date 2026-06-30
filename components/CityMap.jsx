"use client";
import { useState } from "react";

const SLOTS = [
  {
    id: 1,
    icon: "🏗️",
    name: "Slot #1",
    sub: "Available",
    tooltip: {
      title: "District HQ",
      desc: "First startup to launch on Loop claims this prime corner lot. Your brand, on the map.",
      tag: "🔓 Open",
      tagColor: "#68d391",
    },
  },
  {
    id: 2,
    icon: "🏗️",
    name: "Slot #2",
    sub: "Available",
    tooltip: {
      title: "Exchange Tower",
      desc: "A hub for trading xStocks — tokenized equity in Loop-native startups.",
      tag: "🔓 Open",
      tagColor: "#68d391",
    },
  },
  {
    id: 3,
    icon: "🏗️",
    name: "Slot #3",
    sub: "Available",
    tooltip: {
      title: "Builder's Guild",
      desc: "Where teams collaborate, bounties are posted, and quests are born.",
      tag: "🔓 Open",
      tagColor: "#68d391",
    },
  },
  {
    id: 4,
    icon: "🏗️",
    name: "Slot #4",
    sub: "Available",
    tooltip: {
      title: "Founders' Hall",
      desc: "The governance center — $BUILD holders vote, proposals live, history is written.",
      tag: "🔓 Open",
      tagColor: "#68d391",
    },
  },
  {
    id: 5,
    icon: "🏗️",
    name: "Slot #5",
    sub: "Available",
    tooltip: {
      title: "Loop Archive",
      desc: "Every AI agent decision, commit, and treasury action — transparently logged forever.",
      tag: "🔓 Open",
      tagColor: "#68d391",
    },
  },
  {
    id: 6,
    icon: "➕",
    name: "Your startup",
    sub: "Launch on Loop",
    tooltip: {
      title: "Claim your building",
      desc: "Launch your startup on Loop and get a permanent address in Buildtopia city.",
      tag: "🚀 Apply",
      tagColor: "#63b3ed",
    },
    cta: true,
  },
];

export default function CityMap() {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      margin: "3rem auto 0",
      maxWidth: "600px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "16px",
      padding: "2rem 1.5rem 1.5rem",
      textAlign: "center",
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "0.75rem",
        marginBottom: "1.25rem",
      }}>
        {SLOTS.map((slot) => (
          <div
            key={slot.id}
            onMouseEnter={() => setHovered(slot.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              position: "relative",
              background: hovered === slot.id
                ? (slot.cta ? "rgba(99,179,237,0.1)" : "rgba(255,255,255,0.08)")
                : "rgba(255,255,255,0.04)",
              border: hovered === slot.id
                ? (slot.cta ? "1px solid rgba(99,179,237,0.45)" : "1px solid rgba(99,179,237,0.3)")
                : "1px dashed rgba(99,179,237,0.18)",
              borderRadius: "12px",
              padding: "1rem 0.5rem",
              textAlign: "center",
              cursor: "pointer",
              transition: "background 0.18s, border-color 0.18s, transform 0.18s, box-shadow 0.18s",
              transform: hovered === slot.id ? "translateY(-2px) scale(1.02)" : "none",
              boxShadow: hovered === slot.id
                ? "0 4px 24px rgba(99,179,237,0.12)"
                : "none",
            }}
          >
            {/* Tooltip */}
            {hovered === slot.id && (
              <div style={{
                position: "absolute",
                bottom: "calc(100% + 10px)",
                left: "50%",
                transform: "translateX(-50%)",
                background: "rgba(13,20,38,0.98)",
                border: "1px solid rgba(99,179,237,0.3)",
                borderRadius: "10px",
                padding: "0.75rem 1rem",
                width: "180px",
                textAlign: "left",
                zIndex: 50,
                boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                pointerEvents: "none",
              }}>
                <div style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#f0f0f5",
                  marginBottom: "0.35rem",
                  letterSpacing: "-0.01em",
                }}>
                  {slot.tooltip.title}
                </div>
                <div style={{
                  fontSize: "0.72rem",
                  color: "rgba(240,240,245,0.6)",
                  lineHeight: 1.5,
                  marginBottom: "0.5rem",
                }}>
                  {slot.tooltip.desc}
                </div>
                <span style={{
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  color: slot.tooltip.tagColor,
                  letterSpacing: "0.03em",
                }}>
                  {slot.tooltip.tag}
                </span>
                {/* Arrow */}
                <div style={{
                  position: "absolute",
                  bottom: "-6px",
                  left: "50%",
                  transform: "translateX(-50%) rotate(45deg)",
                  width: "10px",
                  height: "10px",
                  background: "rgba(13,20,38,0.98)",
                  borderRight: "1px solid rgba(99,179,237,0.3)",
                  borderBottom: "1px solid rgba(99,179,237,0.3)",
                }} />
              </div>
            )}

            <div style={{ fontSize: "1.6rem", marginBottom: "0.4rem" }}>
              {slot.icon}
            </div>
            <div style={{
              fontWeight: 600,
              fontSize: "0.78rem",
              color: hovered === slot.id ? "#f0f0f5" : "rgba(240,240,245,0.65)",
              marginBottom: "0.2rem",
              transition: "color 0.18s",
            }}>
              {slot.name}
            </div>
            <div style={{
              fontSize: "0.68rem",
              color: hovered === slot.id
                ? (slot.cta ? "#63b3ed" : "rgba(240,240,245,0.55)")
                : "rgba(240,240,245,0.35)",
              transition: "color 0.18s",
            }}>
              {slot.sub}
            </div>
          </div>
        ))}
      </div>
      <p style={{
        margin: 0,
        fontSize: "0.8rem",
        color: "rgba(240,240,245,0.38)",
        letterSpacing: "0.03em",
      }}>
        Hover a building slot to explore · City fills as startups launch on Loop
      </p>
    </div>
  );
}
