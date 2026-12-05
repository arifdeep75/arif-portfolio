import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import Reveal from "./Reveal";

const projects = [
  {
    name: "WedPlan",
    category: "Wedding Planning Platform",
    image: "/projects/wedplan.png",
    description:
      "A wedding marketplace where couples discover vendors and request bookings while vendors manage their services.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Stripe",
    ],
    liveUrl: "https://wedplan-arifdeep75-client.vercel.app/",
    clientRepository: "https://github.com/arifdeep75/wedplan-client",
    serverRepository: "https://github.com/arifdeep75/wedplan-server",
  },
  {
    name: "BookNook",
    category: "Book Management Platform",
    image: "/projects/booknook.png",
    description:
      "An online library to discover and contribute books, borrow available copies, and share reviews.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    liveUrl: "https://book-nook-gamma.vercel.app/",
    clientRepository: "https://github.com/arifdeep75/book-nook",
    serverRepository: "https://github.com/arifdeep75/book-nook-server",
  },
  {
    name: "Bazar Dor",
    category: "E-commerce Platform",
    image: "/projects/bazar-dor.png",
    description:
      "A responsive platform for browsing daily grocery prices across Bangladesh by category and comparing price changes.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
    ],
    liveUrl: "https://bazar-dor-two-ashen.vercel.app/",
    repository: "https://github.com/arifdeep75/bazar-dor",
  },
];

function ProjectAction({ href, label, primary = false, wide = false }) {
  const Icon = primary ? ArrowUpRight : Code2;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/action inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-all duration-300 sm:text-sm ${
        wide ? "col-span-2" : ""
      } ${
        primary
          ? "border-accent bg-accent text-base shadow-lg shadow-accent/10 hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-accent/20"
          : "border-line bg-white/[0.02] text-zinc-200 hover:border-accent/40 hover:bg-accent/[0.06] hover:text-accent"
      }`}
    >
      <Icon
        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/action:translate-x-0.5"
        aria-hidden="true"
      />
      <span className="truncate">{label}</span>
    </a>
  );
}

function ProjectCard({ project, index }) {
  const separateServerRepository =
    project.serverRepository &&
    project.serverRepository !== project.clientRepository;
  const repositoryUrl = project.clientRepository || project.repository;
  const repositoryLabel = project.clientRepository
    ? "View Client Code"
    : "View Repository";
  const actions = [
    { href: project.liveUrl, label: "View Live", primary: true },
    { href: repositoryUrl, label: repositoryLabel },
    ...(separateServerRepository
      ? [{ href: project.serverRepository, label: "View Server Code" }]
      : []),
  ];

  return (
    <Reveal delay={index * 100} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-2xl hover:shadow-black/30">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-[#101214]">
          <Image
            src={project.image}
            alt={`${project.name} website preview`}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/5"
          />
          <span className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-base/80 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-200 backdrop-blur-md sm:text-[11px]">
            {project.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
            {project.description}
          </p>

          <ul
            aria-label={`${project.name} technology stack`}
            className="mt-5 flex flex-wrap gap-2"
          >
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-line bg-white/[0.025] px-2.5 py-1 text-[11px] font-medium text-zinc-300 sm:text-xs"
              >
                {technology}
              </li>
            ))}
          </ul>

          <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
            {actions.map((action) => (
              <ProjectAction
                key={action.label}
                {...action}
                wide={actions.length === 3}
              />
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative isolate overflow-hidden border-t border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-16 -z-10 h-[30rem] w-[30rem] rounded-full bg-accent/[0.035] blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent">
            Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-4 max-w-2xl font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
          >
            Selected Projects
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[16px]">
            A selection of live projects across wedding planning, books, and
            everyday market prices.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
