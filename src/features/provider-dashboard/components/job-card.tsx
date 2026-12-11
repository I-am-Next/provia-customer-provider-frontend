"use client";

import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react";

type JobCardProps = {
  title: string;
  customer: string;
  location: string;
  date: string;
  amount: string;
  status: "PENDING" | "ACCEPTED" | "IN PROGRESS" | "COMPLETED";
};

export function JobCard({
  title,
  customer,
  location,
  date,
  amount,
  status,
}: JobCardProps) {
  const styles = {
    PENDING: "bg-amber-500/10 text-amber-400 border-amber-500/20",

    ACCEPTED: "bg-blue-500/10 text-blue-400 border-blue-500/20",

    "IN PROGRESS": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",

    COMPLETED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  return (
    <article className="group relative overflow-hidden rounded-[30px] border border-white/5 bg-gradient-to-br from-[#101827] via-[#131d2b] to-[#162233] p-6 shadow-[0_15px_40px_rgba(0,0,0,.35)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/20">
      {/* Glow */}
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Reflection */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/[0.04] to-transparent" />

      {/* Inner Border */}
      <div className="pointer-events-none absolute inset-0 rounded-[30px] border border-white/5" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">{title}</h3>

            <p className="mt-2 text-slate-400">{customer}</p>
          </div>

          <span
            className={`rounded-full border px-4 py-2 text-xs font-semibold ${styles[status]}`}
          >
            {status}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin size={15} />
            {location}
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays size={15} />
            {date}
          </div>

          <div className="flex items-center gap-2">
            <Clock3 size={15} />2 hrs
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="text-[30px] font-black text-emerald-400">
            {amount}
          </span>

          <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 px-5 py-3 font-semibold text-white transition hover:brightness-110">
            Open Job
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
