"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { about, education } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      style={{ padding: "96px 24px" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <SectionHeading label="Background" title="About Me" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          >
            <p
              style={{
                fontSize: "17px",
                color: "#94a3b8",
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              {about}
            </p>

            {/* Quick facts */}
            <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { icon: "🎓", text: "MS Artificial Intelligence, Northeastern University (2025–2027)" },
                { icon: "📍", text: "San Jose, CA" },
                { icon: "📧", text: "patodia.pa@northeastern.edu" },
              ].map((item) => (
                <div key={item.text} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "14px", flexShrink: 0 }}>{item.icon}</span>
                  <span style={{ fontSize: "14px", color: "#94a3b8" }}>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#818cf8",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                margin: "0 0 8px",
              }}
            >
              Education
            </h3>
            {education.map((edu) => (
              <div
                key={edu.school}
                style={{
                  background: "#0f172a",
                  border: `1px solid ${edu.current ? "rgba(129,140,248,0.3)" : "#334155"}`,
                  borderRadius: "12px",
                  padding: "20px",
                  position: "relative",
                }}
              >
                {edu.current && (
                  <span
                    style={{
                      position: "absolute",
                      top: "16px",
                      right: "16px",
                      background: "rgba(129,140,248,0.15)",
                      border: "1px solid rgba(129,140,248,0.3)",
                      borderRadius: "100px",
                      padding: "2px 8px",
                      fontSize: "11px",
                      color: "#818cf8",
                      fontWeight: 500,
                    }}
                  >
                    Current
                  </span>
                )}
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: "15px",
                    color: "#e2e8f0",
                    marginBottom: "4px",
                  }}
                >
                  {edu.school}
                </div>
                <div style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "6px" }}>
                  {edu.degree}
                </div>
                <div style={{ fontSize: "12px", color: "#475569", display: "flex", gap: "12px" }}>
                  <span>{edu.location}</span>
                  <span>{edu.period}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
