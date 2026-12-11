"use client";

import { ArrowRight } from "lucide-react";

import { JobCard } from "./job-card";

const jobs = [
  {
    id: 1,
    title: "Kitchen Faucet Repair",
    customer: "Sarah Jenkins",
    location: "Lekki, Lagos",
    date: "Today • 10:00 AM",
    amount: "₦25,000",
    status: "IN PROGRESS" as const,
  },
  {
    id: 2,
    title: "Generator Installation",
    customer: "Michael Chen",
    location: "Victoria Island",
    date: "Tomorrow • 1:00 PM",
    amount: "₦80,000",
    status: "ACCEPTED" as const,
  },
  {
    id: 3,
    title: "Outdoor Lighting",
    customer: "Emma Wilson",
    location: "Ikoyi",
    date: "Friday • 9:30 AM",
    amount: "₦45,000",
    status: "PENDING" as const,
  },
];

export default function ProviderRecentJobs() {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-emerald-500/20 bg-gradient-to-br from-[#0b1420] via-[#101a29] to-[#121e2f] p-7 shadow-[0_18px_50px_rgba(0,0,0,.45)]">
      {/* Glow */}
      <div className="absolute -left-20 top-10 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Reflection */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.04] to-transparent" />

      {/* Inner Border */}
      <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-white/5" />

      <div className="relative">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-400">
              Current Work
            </p>

            <h2 className="mt-3 text-[34px] font-black text-white">
              Recent Jobs
            </h2>
          </div>

          <button className="flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-5 py-3 font-medium text-emerald-400 transition hover:bg-emerald-500/20">
            View All
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="space-y-5">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              title={job.title}
              customer={job.customer}
              location={job.location}
              date={job.date}
              amount={job.amount}
              status={job.status}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
