"use client";

import {
  Bell,
  ChevronRight,
  CircleHelp,
  LogOut,
  Lock,
  Pencil,
} from "lucide-react";

export default function ProviderAccountActions() {
  const actions = [
    {
      icon: <Pencil size={20} />,
      title: "Edit Profile",
      subtitle: "Update your personal information",
      danger: false,
    },
    {
      icon: <Lock size={20} />,
      title: "Security",
      subtitle: "Password and account security",
      danger: false,
    },
    {
      icon: <Bell size={20} />,
      title: "Notifications",
      subtitle: "Manage alerts and reminders",
      danger: false,
    },
    {
      icon: <CircleHelp size={20} />,
      title: "Help & Support",
      subtitle: "Contact support or view FAQs",
      danger: false,
    },
    {
      icon: <LogOut size={20} />,
      title: "Logout",
      subtitle: "Sign out of your provider account",
      danger: true,
    },
  ];

  return (
    <section
      className="
        rounded-[32px]
        border border-white/10
        bg-white/[0.04]
        p-6
        backdrop-blur-xl
      "
    >
      <div className="mb-8">
        <p className="text-sm text-cyan-400">Account</p>

        <h2 className="mt-2 text-3xl font-black text-white">Settings</h2>
      </div>

      <div className="divide-y divide-white/10">
        {actions.map((action) => (
          <button
            key={action.title}
            className="
              flex
              w-full
              items-center
              justify-between
              py-5
              text-left
              transition
              hover:bg-white/[0.02]
            "
          >
            <div className="flex items-center gap-4">
              <div
                className={`
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  ${
                    action.danger
                      ? "bg-red-500/10 text-red-400"
                      : "bg-cyan-500/10 text-cyan-400"
                  }
                `}
              >
                {action.icon}
              </div>

              <div>
                <h3
                  className={`text-lg font-semibold ${
                    action.danger ? "text-red-400" : "text-white"
                  }`}
                >
                  {action.title}
                </h3>

                <p className="mt-1 text-sm text-white/45">{action.subtitle}</p>
              </div>
            </div>

            <ChevronRight size={20} className="text-white/30" />
          </button>
        ))}
      </div>
    </section>
  );
}
