"use client";

import { ChevronDown, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const earnings = [
  { month: "Jan", amount: 320000 },
  { month: "Feb", amount: 420000 },
  { month: "Mar", amount: 510000 },
  { month: "Apr", amount: 690000 },
  { month: "May", amount: 820000 },
  { month: "Jun", amount: 1200000 },
];

const currency = new Intl.NumberFormat("en-NG");

export default function ProviderEarningsChart() {
  const current = earnings[earnings.length - 1].amount;

  const average = Math.round(
    earnings.reduce((sum, item) => sum + item.amount, 0) / earnings.length,
  );

  return (
    <section className="relative mb-10 overflow-hidden rounded-[32px] border border-emerald-500/15 bg-gradient-to-br from-[#0d1623] via-[#111c2a] to-[#152131] p-6 shadow-[0_20px_45px_rgba(0,0,0,.35)]">
      {/* Glow */}
      <div className="absolute -left-24 top-10 h-60 w-60 rounded-full bg-emerald-500/10 blur-[120px]" />

      {/* Reflection */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.05] to-transparent" />

      {/* Border */}
      <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-white/5" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
              PERFORMANCE
            </p>

            <h2 className="mt-3 text-[42px] font-bold tracking-[-0.04em] text-white">
              ₦{currency.format(current)}
            </h2>

            <div className="mt-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-400" />

              <span className="text-sm font-medium text-emerald-400">
                +18.4%
              </span>

              <span className="text-sm text-slate-400">
                compared to last month
              </span>
            </div>
          </div>

          <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur-xl transition hover:border-emerald-500/30 hover:bg-white/10">
            This Month
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={earnings}
              margin={{
                top: 10,
                left: 0,
                right: 0,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient id="earningsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity={0.35} />

                  <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid vertical={false} stroke="rgba(255,255,255,.04)" />

              <XAxis
                dataKey="month"
                tick={{
                  fill: "#94A3B8",
                  fontSize: 12,
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis hide />

              <Tooltip
                cursor={{
                  stroke: "#22C55E",
                  strokeDasharray: "4 4",
                }}
                contentStyle={{
                  background: "#111C2A",
                  border: "1px solid rgba(34,197,94,.25)",
                  borderRadius: "18px",
                  color: "#fff",
                }}
                formatter={(value) => [
                  `₦${currency.format(Number(value))}`,
                  "Earnings",
                ]}
              />

              <Area
                type="natural"
                dataKey="amount"
                stroke="#22C55E"
                strokeWidth={4}
                fill="url(#earningsFill)"
                activeDot={{
                  r: 8,
                  fill: "#22C55E",
                  stroke: "#fff",
                  strokeWidth: 3,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-widest text-slate-500">
              Highest
            </p>

            <p className="mt-2 text-2xl font-bold text-white">
              ₦{currency.format(current)}
            </p>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-widest text-slate-500">
              Average
            </p>

            <p className="mt-2 text-2xl font-bold text-white">
              ₦{currency.format(average)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
