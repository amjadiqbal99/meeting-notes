type BadgeProps = {
  children: React.ReactNode;
  tone?: "default" | "success" | "warning";
};

export function Badge({ children, tone = "default" }: BadgeProps) {
  const tones = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-mint text-emerald-800",
    warning: "bg-amber text-amber-900",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}
