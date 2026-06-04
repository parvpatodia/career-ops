"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} style={{ padding: "96px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <SectionHeading
            label="Career"
            title="Experience"
            subtitle="From autonomous vehicle testing at a live commercial port to reliability engineering at a major bank, and now teaching AI at Northeastern."
          />
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: "24px",
              top: "8px",
              bottom: "8px",
              width: "1px",
              background: "linear-gradient(to bottom, #818cf8, #334155 60%, transparent)",
            }}
          />

          <div
            style={{ display: "flex", flexDirection: "column", gap: "40px" }}
            className="timeline"
          >
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 + i * 0.1 }}
                style={{ display: "flex", gap: "32px", paddingLeft: "0" }}
                className="timeline-item"
              >
                {/* Dot */}
                <div
                  style={{
                    flexShrink: 0,
                    width: "48px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    paddingTop: "20px",
                  }}
                >
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: exp.current ? "#818cf8" : "#334155",
                      border: `2px solid ${exp.current ? "#818cf8" : "#475569"}`,
                      boxShadow: exp.current ? "0 0 12px rgba(129,140,248,0.5)" : "none",
                      flexShrink: 0,
                    }}
                  />
                </div>

                {/* Card */}
                <div
                  style={{
                    flex: 1,
                    background: "#0f172a",
                    border: `1px solid ${exp.current ? "rgba(129,140,248,0.2)" : "#334155"}`,
                    borderRadius: "16px",
                    padding: "24px",
                  }}
                >
                  {/* Header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "16px",
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                        <h3
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontWeight: 700,
                            fontSize: "17px",
                            color: "#e2e8f0",
                            margin: 0,
                            letterSpacing: "-0.2px",
                          }}
                        >
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span
                            style={{
                              fontSize: "11px",
                              padding: "2px 8px",
                              background: "rgba(129,140,248,0.1)",
                              border: "1px solid rgba(129,140,248,0.25)",
                              borderRadius: "100px",
                              color: "#818cf8",
                              fontWeight: 500,
                              flexShrink: 0,
                            }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      <p
                        style={{
                          fontSize: "14px",
                          color: "#818cf8",
                          margin: "4px 0 0",
                          fontWeight: 500,
                        }}
                      >
                        {exp.company}
                        <span style={{ color: "#475569", fontWeight: 400 }}>
                          {" "}· {exp.location}
                        </span>
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#475569",
                        fontWeight: 500,
                        flexShrink: 0,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  {/* Bullets */}
                  <ul
                    style={{
                      margin: 0,
                      padding: 0,
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {exp.bullets.map((bullet, bi) => (
                      <li
                        key={bi}
                        style={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          color: "#94a3b8",
                          lineHeight: 1.6,
                        }}
                      >
                        <span
                          style={{
                            color: "#818cf8",
                            flexShrink: 0,
                            marginTop: "6px",
                            display: "block",
                            width: "4px",
                            height: "4px",
                            borderRadius: "50%",
                            background: "#818cf8",
                          }}
                          aria-hidden
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .timeline-item {
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
