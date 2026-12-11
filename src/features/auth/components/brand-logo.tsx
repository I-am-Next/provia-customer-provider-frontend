import { ArrowUpRight } from "lucide-react";

type BrandLogoProps = {
  compact?: boolean;
  className?: string;
};

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-300 via-emerald-500 to-emerald-800 shadow-[0_4px_20px_rgba(0,230,118,0.25)]">
        <span className="text-3xl font-black leading-none tracking-tighter text-white">
          P
        </span>
        <div className="absolute bottom-0 right-0 h-3 w-3 rounded-tl-lg bg-white/20" />
      </div>

      {!compact && (
        <div className="flex items-center">
          <span className="text-[27px] font-extrabold tracking-tight text-white">
            Provia
          </span>
          <ArrowUpRight
            size={13}
            className="ml-0.5 mt-[-12px] text-emerald-400"
          />
        </div>
      )}
    </div>
  );
}
