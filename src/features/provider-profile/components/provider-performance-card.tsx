"use client";

import { Star, BriefcaseBusiness, Clock3, Trophy } from "lucide-react";

export default function ProviderPerformanceCard() {
  const stats = [
    {
      icon: <Star size={22} />,
      title: "Rating",
      value: "4.9",
      subtitle: "127 Reviews",
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
    },
    {
      icon: <BriefcaseBusiness size={22} />,
      title: "Jobs",
      value: "284",
      subtitle: "Completed",
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
    {
      icon: <Clock3 size={22} />,
      title: "Response",
      value: "18m",
      subtitle: "Average",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      icon: <Trophy size={22} />,
      title: "Completion",
      value: "98%",
      subtitle: "Excellent",
      color: "text-green-400",
      bg: "bg-green-400/10",
    },
  ];

  return (
    <section
      className="
        rounded-[28px]
        border border-white/10
        bg-white/[0.03]
        p-6
      "
    >
      <div className="mb-8">
        <p className="text-sm text-cyan-400">Performance</p>

        <h2 className="mt-2 text-3xl font-black text-white">Statistics</h2>
      </div>

      <div className="space-y-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="
              flex items-center justify-between
              rounded-2xl
              border border-white/10
              bg-black/30
              p-5
            "
          >
            <div className="flex items-center gap-4">
              <div
                className={`
                  flex h-12 w-12
                  items-center
                  justify-center
                  rounded-xl
                  ${item.bg}
                  ${item.color}
                `}
              >
                {item.icon}
              </div>

              <div>
                <p className="text-sm text-white/45">{item.title}</p>

                <p className="mt-1 text-sm text-white/60">{item.subtitle}</p>
              </div>
            </div>

            <h3 className="text-2xl font-black text-white">{item.value}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
