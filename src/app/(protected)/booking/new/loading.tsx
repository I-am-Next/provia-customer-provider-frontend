import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#082C25]">
      <div className="flex items-center gap-3 text-emerald-200">
        <LoaderCircle size={22} className="animate-spin" />
        <span className="text-sm">Preparing your booking...</span>
      </div>
    </main>
  );
}
