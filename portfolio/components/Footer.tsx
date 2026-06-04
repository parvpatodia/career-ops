import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        borderTop: "1px solid #1e293b",
        padding: "32px 24px",
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: "13px", color: "#475569", margin: 0 }}>
        {profile.name} · {profile.location} · {year}
      </p>
    </footer>
  );
}
