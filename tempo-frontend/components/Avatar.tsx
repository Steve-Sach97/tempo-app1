import { C } from "@/lib/tokens";

interface AvatarProps {
  name: string;
  color: string;
  size?: number;
}

function getInitials(name: string): string {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function Avatar({ name, color, size = 36 }: AvatarProps) {
  const bg = color + "22";
  const border = color + "55";
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: bg,
        border: `1.5px solid ${border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-dm-mono)",
        fontWeight: 600,
        fontSize: size * 0.38,
        color: color,
        flexShrink: 0,
      }}
    >
      {getInitials(name)}
    </div>
  );
}
