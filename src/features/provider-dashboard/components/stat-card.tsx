"use client";

type StatCardProps = {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  subtitle: string;
  accent: "cyan" | "emerald" | "amber" | "purple";
};

export function StatCard({
  icon,
  title,
  value,
  subtitle,
  accent,
}: StatCardProps) {
  const accents = {
    cyan: {
      icon: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      subtitle: "text-cyan-400",
      glow: "bg-cyan-500/10",
    },
    emerald: {
      icon: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      subtitle: "text-emerald-400",
      glow: "bg-emerald-500/10",
    },
    amber: {
      icon: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      subtitle: "text-amber-400",
      glow: "bg-amber-500/10",
    },
    purple: {
      icon: "bg-violet-500/10 text-violet-400 border-violet-500/20",
      subtitle: "text-violet-400",
      glow: "bg-violet-500/10",
    },
  };

  const style = accents[accent];

  return (
    <article className="group relative overflow-hidden rounded-[28px] border border-white/5 bg-gradient-to-br from-[#0F1724] via-[#131D2B] to-[#162334] p-5 shadow-[0_15px_35px_rgba(0,0,0,.35)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/20">
      {/* Glow */}
      <div
        className={`absolute -right-8 -top-8 h-24 w-24 rounded-full ${style.glow} opacity-60 blur-3xl`}
      />

      {/* Reflection */}
      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/[0.05] to-transparent" />

      {/* Inner Border */}
      <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-white/5" />

      <div className="relative">
        {/* Top Row */}
        <div className="flex items-start justify-between">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${style.icon}`}
          >
            {icon}
          </div>

          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${style.subtitle} bg-white/5`}
          >
            {subtitle}
          </span>
        </div>

        {/* Title */}
        <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
          {title}
        </p>

        {/* Value */}
        <h3 className="mt-2 text-[32px] font-bold tracking-[-0.04em] leading-none text-white">
          {value}
        </h3>
      </div>
    </article>
  );
}
