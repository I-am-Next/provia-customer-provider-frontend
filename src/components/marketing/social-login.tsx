import { Apple } from "lucide-react";

export function SocialLogin() {
  return (
    <div className="pt-6">
      
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />

        <span className="text-xs tracking-[0.3em] text-white/40">
          OR CONTINUE WITH
        </span>

        <div className="h-px flex-1 bg-white/10" />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        
        <button className="flex h-16 items-center justify-center rounded-3xl bg-white/10 text-xl font-semibold transition hover:bg-white/15">
          G
        </button>

        <button className="flex h-16 items-center justify-center rounded-3xl bg-white/10 transition hover:bg-white/15">
          <Apple className="h-8 w-8" />
        </button>
      </div>
    </div>
  );
}