"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const domainColors: Record<string, { bg: string; border: string; text: string }> = {
  "Computer Vision": {
    bg: "rgba(34,211,238,0.06)",
    border: "rgba(34,211,238,0.2)",
    text: "#22d3ee",
  },
  "Multi-Agent / LLM": {
    bg: "rgba(129,140,248,0.06)",
    border: "rgba(129,140,248,0.2)",
    text: "#818cf8",
  },
  "Robotics / Systems": {
    bg: "rgba(74,222,128,0.06)",
    border: "rgba(74,222,128,0.2)",
    text: "#4ade80",
  },
  "Full-Stack": {
    bg: "rgba(251,191,36,0.06)",
    border: "rgba(251,191,36,0.2)",
    text: "#fbbf24",
  },
};

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      style={{ padding: "96px 24px", background: "rgba(15,23,42,0.3)" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <SectionHeading
            label="Toolkit"
            title="Skills"
            subtitle="Tools and frameworks grouped by domain."
          />
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "20px",
          }}
          className="skills-grid"
        >
          {skills.map((group, gi) => {
            const colors = domainColors[group.domain] ?? {
              bg: "rgba(129,140,248,0.06)",
              border: "rgba(129,140,248,0.2)",
              text: "#818cf8",
            };

            return (
              <motion.div
                key={group.domain}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 + gi * 0.1 }}
                style={{
                  background: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "16px",
                  padding: "24px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: colors.text,
                      flexShrink: 0,
                    }}
                  />
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      color: colors.text,
                      margin: 0,
                      letterSpacing: "0.3px",
                    }}
                  >
                    {group.domain}
                  </h3>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "12px",
                        padding: "5px 10px",
                        background: colors.bg,
                        border: `1px solid ${colors.border}`,
                        borderRadius: "6px",
                        color: "#e2e8f0",
                        fontWeight: 500,
                        transition: "background 0.2s",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 560px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
