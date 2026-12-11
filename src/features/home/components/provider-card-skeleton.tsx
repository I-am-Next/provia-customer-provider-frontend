export function ProviderCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#174B36] bg-[#071F18]/90 p-3.5">
      <div className="flex items-start gap-3">
        <div className="h-[62px] w-[62px] shrink-0 rounded-2xl border border-[#174B36] bg-[#0A2A1E]" />

        <div className="min-w-0 flex-1 space-y-3 pt-1">
          <div className="h-3 w-3/5 rounded-full bg-white/[0.09]" />
          <div className="h-2.5 w-2/5 rounded-full bg-white/[0.06]" />
          <div className="h-2.5 w-4/5 rounded-full bg-white/[0.06]" />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#174B36] pt-3">
        <div className="h-2.5 w-2/5 rounded-full bg-white/[0.06]" />
        <div className="h-8 w-24 rounded-lg border border-[#174B36] bg-transparent" />
      </div>
    </div>
  );
}
