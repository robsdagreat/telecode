interface StatCardProps {
  icon: string;
  value: number | string;
  label: string;
}

export function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <div style={{
      flex: 1, background: "#12121e", border: "1px solid #1e1e3a",
      borderRadius: 16, padding: "14px 0", textAlign: "center",
    }}>
      <div style={{ fontSize: 20 }}>{icon}</div>
      <div style={{ fontSize: 22, fontWeight: 900, color: "#e2e8f0", lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>{label}</div>
    </div>
  );
}
