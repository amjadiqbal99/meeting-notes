import { Stat } from "@/lib/data";

type StatsGridProps = {
  stats: Stat[];
};

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="panel p-5">
          <p className="eyebrow">{stat.label}</p>
          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-3xl font-semibold text-slate-950">{stat.value}</p>
              <p className="mt-2 text-sm text-slate-500">{stat.context}</p>
            </div>
            <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-emerald-800">
              {stat.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
