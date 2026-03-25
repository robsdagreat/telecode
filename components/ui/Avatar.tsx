interface AvatarProps {
  avatar: string;
  size?: number;
  ring?: boolean;
}

export function Avatar({ avatar, size = 48, ring = false }: AvatarProps) {
  return (
    <div
      style={{
        width: size, height: size, borderRadius: "50%",
        fontSize: size * 0.55,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: ring ? "linear-gradient(135deg,#6366f1,#f43f5e)" : "#1a1a2e",
        border: ring ? "none" : "2px solid #1e1e3a",
        boxShadow: ring ? "0 0 20px #6366f166" : "none",
        flexShrink: 0,
      }}
    >
      {avatar}
    </div>
  );
}
