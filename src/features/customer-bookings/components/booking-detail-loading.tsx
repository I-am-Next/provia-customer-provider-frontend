export default function BookingDetailLoading() {
  return (
    <main className="min-h-screen bg-[#06121f] px-5 py-10 font-[var(--font-outfit)]">
      <div className="mx-auto max-w-4xl animate-pulse space-y-6">
        <div className="h-5 w-40 rounded bg-white/10" />
        <div className="h-8 w-64 rounded bg-white/10" />

        <section className="rounded-[30px] border border-white/10 bg-white/[0.03] p-7">
          <div className="h-7 w-2/3 rounded bg-white/10" />
          <div className="mt-5 h-4 w-full rounded bg-white/10" />
          <div className="mt-3 h-4 w-4/5 rounded bg-white/10" />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-24 rounded-2xl bg-white/10" />
            ))}
          </div>
        </section>

        <div className="h-48 rounded-[30px] bg-white/[0.03]" />
      </div>
    </main>
  );
}
