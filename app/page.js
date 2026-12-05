import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Temporary review canvas — replaced by the Hero section next. */}
      <main id="home" className="relative min-h-[160vh] overflow-hidden">
        <div
          aria-hidden="true"
          className="ambient-glow pointer-events-none absolute inset-x-0 top-0 h-[32rem]"
        />
        <div
          aria-hidden="true"
          className="canvas-grid pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 pt-40 sm:px-8">
          <span className="rounded-full border border-line bg-surface/60 px-4 py-2 text-xs uppercase tracking-widest text-muted">
            Section 01 <span className="mx-2 text-accent">/</span> Navbar
          </span>
        </div>
      </main>
    </>
  );
}
