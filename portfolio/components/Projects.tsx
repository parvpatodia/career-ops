"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence, LayoutGroup } from "framer-motion";
import { projects, type ProjectDomain } from "@/lib/data";
import SectionHeading from "./SectionHeading";

type Filter = "All" | ProjectDomain;

const filters: Filter[] = [
  "All",
  "Computer Vision",
  "LLMs & Agents",
  "Robotics",
  "Full-Stack",
];

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M2 12L12 2M12 2H7M12 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface ProjectCardProps {
  project: typeof projects[number];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10, scale: 0.97 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0f172a",
        border: `1px solid ${hovered ? "rgba(129,140,248,0.4)" : "#334155"}`,
        borderRadius: "16px",
        padding: "28px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        cursor: "default",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 0 20px rgba(129,140,248,0.15), 0 8px 32px rgba(0,0,0,0.4)" : "0 2px 8px rgba(0,0,0,0.2)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "18px",
                color: "#e2e8f0",
                margin: 0,
                letterSpacing: "-0.2px",
              }}
            >
              {project.title}
            </h3>
            {project.badge && (
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 500,
                  padding: "2px 8px",
                  borderRadius: "100px",
                  background:
                    project.badge === "Active"
                      ? "rgba(34,211,238,0.1)"
                      : "rgba(129,140,248,0.1)",
                  border:
                    project.badge === "Active"
                      ? "1px solid rgba(34,211,238,0.3)"
                      : "1px solid rgba(129,140,248,0.3)",
                  color: project.badge === "Active" ? "#22d3ee" : "#818cf8",
                  flexShrink: 0,
                }}
              >
                {project.badge}
              </span>
            )}
          </div>
          <p
            style={{
              fontSize: "13px",
              color: "#94a3b8",
              margin: 0,
              fontWeight: 500,
            }}
          >
            {project.subtitle}
          </p>
        </div>
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: "14px",
          color: "#94a3b8",
          lineHeight: 1.7,
          margin: 0,
          flex: 1,
        }}
      >
        {project.description}
      </p>

      {/* Metrics */}
      {project.metrics && project.metrics.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          {project.metrics.map((m) => (
            <div
              key={m.label}
              style={{
                background: "rgba(15,23,42,0.8)",
                border: "1px solid #334155",
                borderRadius: "8px",
                padding: "8px 12px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#4ade80",
                  lineHeight: 1.2,
                }}
              >
                {m.value}
              </div>
              <div style={{ fontSize: "11px", color: "#475569", marginTop: "2px" }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stack tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.stack.map((tech) => (
          <span
            key={tech}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              padding: "3px 8px",
              background: "rgba(30,41,59,0.8)",
              border: "1px solid #334155",
              borderRadius: "4px",
              color: "#94a3b8",
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "4px",
          borderTop: "1px solid #1e293b",
        }}
      >
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {project.domains.map((d) => (
            <span
              key={d}
              style={{
                fontSize: "11px",
                padding: "2px 8px",
                background: "rgba(129,140,248,0.08)",
                border: "1px solid rgba(129,140,248,0.15)",
                borderRadius: "100px",
                color: "#818cf8",
                fontWeight: 500,
              }}
            >
              {d}
            </span>
          ))}
        </div>

        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              color: "#94a3b8",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: 500,
              transition: "color 0.2s",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#818cf8")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
          >
            <GitHubIcon />
            View Code
            <ExternalLinkIcon />
          </a>
        ) : project.githubPrivate ? (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              color: "#475569",
              fontSize: "13px",
              fontWeight: 500,
            }}
          >
            <GitHubIcon />
            Private repo
          </span>
        ) : null}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.domains.includes(activeFilter as ProjectDomain));

  return (
    <section
      id="projects"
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
            label="Work"
            title="Projects"
            subtitle="Systems built from scratch: computer vision pipelines, LLM routing engines, and satellite imagery analysis."
          />
        </motion.div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "40px",
            flexWrap: "wrap",
          }}
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: "8px 18px",
                borderRadius: "100px",
                border: `1px solid ${activeFilter === f ? "rgba(129,140,248,0.5)" : "#334155"}`,
                background: activeFilter === f ? "rgba(129,140,248,0.12)" : "transparent",
                color: activeFilter === f ? "#818cf8" : "#94a3b8",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "'Inter', sans-serif",
              }}
              onMouseEnter={(e) => {
                if (activeFilter !== f) {
                  e.currentTarget.style.borderColor = "rgba(129,140,248,0.3)";
                  e.currentTarget.style.color = "#e2e8f0";
                }
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== f) {
                  e.currentTarget.style.borderColor = "#334155";
                  e.currentTarget.style.color = "#94a3b8";
                }
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <LayoutGroup>
          <motion.div
            layout
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "24px",
            }}
            className="projects-grid"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
