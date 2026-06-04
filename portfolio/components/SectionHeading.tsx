interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div style={{ marginBottom: "56px" }}>
      <span
        style={{
          display: "inline-block",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "12px",
          fontWeight: 500,
          color: "#818cf8",
          letterSpacing: "2px",
          textTransform: "uppercase",
          marginBottom: "12px",
          background: "rgba(129,140,248,0.08)",
          border: "1px solid rgba(129,140,248,0.2)",
          borderRadius: "4px",
          padding: "4px 10px",
        }}
      >
        {label}
      </span>
      <h2
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(28px, 4vw, 40px)",
          fontWeight: 700,
          color: "#e2e8f0",
          margin: "0 0 12px",
          letterSpacing: "-0.5px",
          lineHeight: 1.2,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: "16px",
            color: "#94a3b8",
            margin: 0,
            maxWidth: "560px",
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
