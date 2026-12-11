export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#03110E] text-[#F4FBF7]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_78%_54%_at_50%_0%,rgba(0,139,91,0.12),transparent_76%)]"
      />
      <div className="relative z-10 min-h-dvh">{children}</div>
    </main>
  );
}
