import Image from "next/image";
import { ArrowDown, Download, Mail } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";

const stats = [
  { value: "3", suffix: "+", label: "Projects Built" },
  { value: "12", suffix: "+", label: "Skills & Tools" },
];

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
        className="canvas-grid pointer-events-none absolute inset-0 -z-10 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[22%] -z-10 hidden h-96 w-96 rounded-full bg-accent/[0.05] blur-[120px] lg:block"
      />

      <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-center px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="fade-up lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/[0.06] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-accent-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(163,230,53,0.9)]" />
              Open to Internship Opportunities
            </span>

            <h1 className="mt-7 font-display text-4xl font-bold leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[0.94] xl:text-[4.5rem]">
              <span className="block">
                Building <span className="text-accent">Digital</span>
              </span>
              <span className="block">
                <span className="text-accent">Experiences</span> That
              </span>
              <span className="block">
                Make an <span className="text-accent">Impact.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              I&apos;m{" "}
              <span className="font-semibold text-white">Deep</span>, a{" "}
              <span className="font-medium text-accent">
                Full Stack Developer
              </span>{" "}
              and Computer Science student at NITER. I enjoy building modern,
              responsive web applications and solving real-world problems
              through technology.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#projects"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-sm font-semibold text-[#07080a] shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-xl hover:shadow-accent/30"
              >
                Explore My Projects
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/resume_of_Deep.pdf"
                download
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-line bg-surface/60 px-6 text-sm font-semibold text-white transition-colors duration-300 hover:border-accent/40 hover:text-accent"
              >
                Download Resume
                <Download
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Social links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/arifdeep75"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface/60 text-zinc-300 transition-colors duration-300 hover:border-accent/50 hover:text-accent"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/arifdeep75/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface/60 text-zinc-300 transition-colors duration-300 hover:border-accent/50 hover:text-accent"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href="mailto:arifdeep75@gmail.com"
                className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-line bg-surface/60 px-4 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-accent/50 hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me
              </a>
            </div>

            {/* Stats */}
            <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 sm:gap-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                    {stat.suffix ? (
                      <span className="text-accent">{stat.suffix}</span>
                    ) : null}
                  </dd>
                  <dt className="mt-1.5 text-[10px] font-medium uppercase leading-snug tracking-[0.12em] text-muted sm:whitespace-nowrap">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Portrait */}
          <div
            className="fade-up relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            style={{ animationDelay: "150ms" }}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent/[0.07] blur-2xl"
            />

            <div className="group relative overflow-hidden rounded-[2rem] border border-accent/25 bg-surface shadow-2xl shadow-black/50 ring-1 ring-white/5 transition-all duration-500 hover:border-accent/50 hover:shadow-accent/20">
              <div className="relative aspect-[7/8] overflow-hidden rounded-[2rem]">
                <Image
                  src="/deep.png"
                  alt="Portrait of Md. Arif Shahriar Deep"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/70 via-base/5 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10"
                />
              </div>
            </div>

            <div className="absolute -bottom-3 right-4 z-10 whitespace-nowrap rounded-lg border border-line bg-[#0b0d10] px-3 py-1.5 font-mono text-[11px] shadow-lg shadow-black/40">
              <span className="text-zinc-500">const</span>{" "}
              <span className="text-zinc-200">role</span>{" "}
              <span className="text-zinc-500">=</span>{" "}
              <span className="text-accent">{'"fullstack"'}</span>
              <span className="text-zinc-500">;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
