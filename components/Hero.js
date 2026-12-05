import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
} from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* Background layers */}
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="canvas-grid pointer-events-none absolute inset-0 -z-10 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl grid-cols-1 items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-20">
        {/* Copy */}
        <div className="fade-up lg:col-span-7">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-4 py-2 text-xs font-medium uppercase tracking-widest text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Full Stack Developer
          </span>

          <p className="mt-8 font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Md. Arif Shahriar Deep
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
            <span className="block">Building the web,</span>
            <span className="block text-accent">end to end.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m a Computer Science and Engineering student at NITER,
            building modern web experiences with Next.js, React and Tailwind
            CSS.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-base shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-xl hover:shadow-accent/30"
            >
              View projects
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="https://github.com/arifdeep75"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface/60 px-6 text-sm font-semibold text-white transition-colors duration-300 hover:border-accent/40 hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium uppercase tracking-widest text-muted">
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
              CSE @ NITER
            </span>
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-line sm:block"
            />
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-accent" aria-hidden="true" />
              Expected Feb 2029
            </span>
          </div>
        </div>

        {/* Profile card */}
        <div
          className="fade-up relative lg:col-span-5"
          style={{ animationDelay: "150ms" }}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-full bg-accent/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 -z-10 h-40 w-40 rounded-full border border-dashed border-line"
          />

          <div className="relative rounded-3xl border border-line bg-surface/80 p-2 shadow-2xl shadow-black/50 backdrop-blur">
            <div className="rounded-[1.35rem] border border-white/5 bg-base/90 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <span className="truncate font-mono text-xs text-muted">
                  arif.config.js
                </span>
                <span className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-accent">
                  JS
                </span>
              </div>

              <div className="mt-5 space-y-2 font-mono text-xs leading-6 sm:text-sm">
                <p>
                  <span className="text-accent">const</span>{" "}
                  <span className="text-white">arif</span>{" "}
                  <span className="text-zinc-500">= {"{"}</span>
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">role:</span>{" "}
                  <span className="text-accent-soft">
                    &quot;Full Stack Developer&quot;
                  </span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">education:</span>{" "}
                  <span className="text-accent-soft">&quot;CSE @ NITER&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">graduating:</span>{" "}
                  <span className="text-accent-soft">&quot;Feb 2029&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">stack:</span>{" "}
                  <span className="text-zinc-500">[</span>
                </p>
                <p className="pl-8">
                  <span className="text-accent-soft">&quot;Next.js&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-8">
                  <span className="text-accent-soft">&quot;React&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-8">
                  <span className="text-accent-soft">&quot;Tailwind&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-zinc-500">],</span>
                </p>
                <p>
                  <span className="text-zinc-500">{"};"}</span>
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                <span className="inline-flex items-center gap-2 text-xs text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Portfolio
                </span>
                <a
                  href="https://github.com/arifdeep75"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 transition-colors duration-300 hover:text-accent"
                >
                  @arifdeep75
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="float-slow absolute -top-4 right-4 hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-xl shadow-black/40 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Next.js + React
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-widest text-muted xl:flex">
        <span className="h-px w-8 bg-line" />
        Scroll
        <ArrowDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      </div>
    </section>
  );
}
