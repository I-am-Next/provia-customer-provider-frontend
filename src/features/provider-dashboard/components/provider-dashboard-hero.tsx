"use client";

type Props = {
  title: string;
  subtitle: string;
};

export default function ProviderDashboardHero({ title, subtitle }: Props) {
  return (
    <section className="relative mb-8 overflow-hidden pt-3">
      {/* Ambient Glow */}
      <div className="absolute -left-24 -top-12 h-56 w-56 rounded-full bg-emerald-500/10 blur-[100px]" />

      <div className="relative">
        <p className="text-[11px] font-semibold uppercase tracking-[0.30em] text-emerald-400/90">
          OVERVIEW
        </p>

        <h1 className="mt-2 text-[50px] font-extrabold leading-none tracking-[-0.05em] text-white">
          {title}
        </h1>

        <div className="mt-5">
          <p className="text-[22px] font-semibold tracking-[-0.02em] text-white">
            Good Morning, John 👋
          </p>

          <p className="mt-2 max-w-md text-[16px] leading-7 text-slate-400">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
