import {
  Database,
  Layers,
  Monitor,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    title: "Full-Stack Web Development",
    description:
      "Building complete web applications with modern frontend and backend technologies, connecting user interfaces, APIs, and databases.",
    technologies: ["Next.js", "React", "Node.js", "Express.js", "MongoDB"],
    Icon: Layers,
    featured: true,
  },
  {
    title: "Frontend Development",
    description:
      "Creating responsive, interactive, and user-friendly interfaces that deliver smooth experiences across different screen sizes.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
    Icon: Monitor,
  },
  {
    title: "Backend Development & REST APIs",
    description:
      "Developing server-side functionality, RESTful APIs, application logic, and secure communication between frontend and backend.",
    technologies: ["Node.js", "Express.js", "JavaScript", "REST APIs"],
    Icon: Server,
  },
  {
    title: "Database Design & Management",
    description:
      "Working with structured and flexible databases to organize application data and build reliable data-driven applications.",
    technologies: ["MongoDB", "MySQL"],
    Icon: Database,
  },
  {
    title: "Authentication & Application Integration",
    description:
      "Implementing authentication workflows and integrating frontend applications with backend services and databases.",
    technologies: [
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
    ],
    Icon: ShieldCheck,
  },
  {
    title: "Responsive Web Design & Deployment",
    description:
      "Building mobile-friendly web experiences and deploying applications with modern development and version-control workflows.",
    technologies: ["Tailwind CSS", "Git", "GitHub", "Vercel"],
    Icon: Smartphone,
  },
];

function ServiceCard({ service, index }) {
  const Icon = service.Icon;

  return (
    <Reveal delay={index * 80} className="h-full">
      <article
        className={`group flex h-full flex-col rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/25 sm:p-6 ${
          service.featured
            ? "border-accent/35 bg-accent/[0.035] hover:border-accent/55"
            : "border-line bg-surface/50 hover:border-accent/30"
        }`}
      >
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300 ${
            service.featured
              ? "border-accent/25 bg-accent/10 text-accent"
              : "border-line bg-white/[0.025] text-zinc-300 group-hover:border-accent/30 group-hover:bg-accent/[0.06] group-hover:text-accent"
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>

        <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {service.description}
        </p>

        <ul
          aria-label={`${service.title} technologies`}
          className="mt-auto flex flex-wrap gap-2 pt-5"
        >
          {service.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-line bg-white/[0.025] px-2.5 py-1 text-[11px] font-medium text-zinc-300 sm:text-xs"
            >
              {technology}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden border-t border-line/50"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent">
            What I Can Do
          </p>
          <h2
            id="services-heading"
            className="mt-4 max-w-3xl font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
          >
            Building Complete Digital Experiences
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-[16px]">
            From responsive interfaces to powerful backend systems, I build
            modern web applications with a focus on functionality, usability,
            and clean code.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
