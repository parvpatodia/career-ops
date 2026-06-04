"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function Research() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="research" ref={ref} style={{ padding: "96px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <SectionHeading label="Research" title="Research Work" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          style={{
            background: "#0f172a",
            border: "1px solid #334155",
            borderRadius: "16px",
            padding: "32px",
            display: "flex",
            gap: "24px",
            alignItems: "flex-start",
          }}
          className="research-card"
        >
          {/* Icon */}
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "rgba(129,140,248,0.1)",
              border: "1px solid rgba(129,140,248,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="#818cf8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }}>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  color: "#e2e8f0",
                  margin: 0,
                }}
              >
                Final Year Project
              </h3>
              <span
                style={{
                  fontSize: "11px",
                  padding: "2px 8px",
                  background: "rgba(251,191,36,0.1)",
                  border: "1px solid rgba(251,191,36,0.25)",
                  borderRadius: "100px",
                  color: "#fbbf24",
                  fontWeight: 500,
                }}
              >
                NTU
              </span>
            </div>

            <p
              style={{
                fontSize: "14px",
                color: "#818cf8",
                fontWeight: 500,
                margin: "0 0 12px",
              }}
            >
              NTU School of Mechanical and Aerospace Engineering
            </p>

            <h4
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                color: "#cbd5e1",
                margin: "0 0 10px",
              }}
            >
              Automated Mobile Robot Next Generation E-Drivetrain
            </h4>

            <p style={{ fontSize: "14px", color: "#94a3b8", margin: 0, lineHeight: 1.6 }}>
              Designed and developed a next-generation electric drivetrain for an automated mobile robot,
              integrating mechanical design with embedded control systems. The project involved drivetrain
              architecture, motor selection, power electronics, and motion control algorithms for autonomous
              navigation in structured environments.
            </p>

            <div style={{ marginTop: "16px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["Mobile Robotics", "Electric Drivetrain", "Motion Control", "Embedded Systems", "Mechanical Design"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "11px",
                    padding: "3px 10px",
                    background: "rgba(129,140,248,0.08)",
                    border: "1px solid rgba(129,140,248,0.2)",
                    borderRadius: "100px",
                    color: "#818cf8",
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 560px) {
          .research-card {
            flex-direction: column !important;
          }
        }
      `}</style>
    </section>
  );
}
