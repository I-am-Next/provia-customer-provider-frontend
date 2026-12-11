import type { LucideIcon } from "lucide-react";

type AccountTypeCardProps = {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  selected: boolean;
  onClick: () => void;
};

export function AccountTypeCard({
  title,
  description,
  image,
  icon: Icon,
  selected,
  onClick,
}: AccountTypeCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group relative flex min-h-[172px] w-full items-end overflow-hidden rounded-[24px] border text-left transition duration-200 ${
        selected
          ? "border-emerald-400 ring-1 ring-emerald-400/70 shadow-[0_0_25px_rgba(0,230,118,0.12)]"
          : "border-emerald-100/15 hover:border-emerald-400/40"
      }`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url('${image}')` }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#02150F] via-[#03140F]/75 to-[#03140F]/10" />

      <div className="absolute right-4 top-4 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-white/70 bg-black/30">
        {selected && (
          <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(0,230,118,0.8)]" />
        )}
      </div>

      <div className="relative z-10 w-full p-5">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/30 bg-emerald-950/70 text-emerald-300">
          <Icon size={21} />
        </div>

        <h2 className="text-lg font-bold text-white">{title}</h2>

        <p className="mt-1 max-w-[260px] text-xs leading-5 text-white/75">
          {description}
        </p>
      </div>
    </button>
  );
}
