import type { ReactNode } from "react";

type AuthShellProps = {
  children: ReactNode;
};

export function AuthShell({ children }: AuthShellProps) {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#03140F] text-[#F5FFF9]">
      {/* Emerald ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-48 h-[600px] w-[600px] rounded-full bg-emerald-500/[0.09] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -right-40 h-[650px] w-[650px] rounded-full bg-green-500/[0.08] blur-[160px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-950/20 blur-[160px]"
      />

      {/* Subtle texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.8) 0.7px, transparent 0.7px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 min-h-dvh w-full">{children}</div>
    </main>
  );
}
