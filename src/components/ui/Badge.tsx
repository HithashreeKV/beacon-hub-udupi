export default function Badge({ label, color }: { label: string; color?: string }) {
  const colorMap: Record<string, string> = {
    Citizens: "#3b82f6",
    Economy: "#8b5cf6",
    Governance: "#10b981",
    Education: "#06b6d4",
  };
  const bg = color ?? colorMap[label] ?? "#6b7280";
  return (
    <span
      className="text-white text-xs font-semibold px-2.5 py-1 rounded-full"
      style={{ backgroundColor: bg }}
    >
      {label}
    </span>
  );
}