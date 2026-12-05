import {
  CalendarDays,
  GraduationCap,
  MapPin,
  School,
} from "lucide-react";
import Reveal from "./Reveal";

const education = [
  {
    institution:
      "National Institute of Textile Engineering and Research (NITER)",
    stage: "Undergraduate Education",
    Icon: GraduationCap,
    status: "Currently Studying",
    current: true,
    details: [
      {
        label: "Department",
        value: "Computer Science and Engineering (CSE)",
      },
      { label: "Current Level", value: "Level 2, Term 2" },
      {
        label: "Expected Graduation",
        value: "February 2029",
        highlight: true,
        Icon: CalendarDays,
      },
    ],
  },
  {
    institution: "The Millennium Stars School & College",
    stage: "Higher Secondary Certificate",
    Icon: School,
    status: "Completed 2023",
    details: [
      {
        label: "Qualification",
        value: "Higher Secondary Certificate (HSC)",
      },
      { label: "Location", value: "Rangpur, Bangladesh", Icon: MapPin },
    ],
  },
  {
    institution: "Cantonment Public School & College",
    stage: "Secondary School Certificate",
    Icon: School,
    status: "Completed 2021",
    details: [
      {
        label: "Qualification",
        value: "Secondary School Certificate (SSC)",
      },
      { label: "Location", value: "Saidpur, Bangladesh", Icon: MapPin },
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative isolate overflow-hidden border-t border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-16 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/[0.035] blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent">
            Education
          </p>
          <h2
            id="education-heading"
            className="mt-4 max-w-2xl font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
          >
            My Academic Journey
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[16px]">
            My educational journey and academic foundation in computer science
            and technology.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {education.map((entry, index) => {
            const Icon = entry.Icon;

            return (
              <Reveal key={entry.institution} delay={index * 100} className="h-full">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30 sm:p-6 ${
                    entry.current
                      ? "border-accent/35 bg-accent/[0.035] hover:border-accent/55"
                      : "border-line bg-surface/50 hover:border-accent/30"
                  }`}
                >
                  {entry.current ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/[0.07] blur-3xl"
                    />
                  ) : null}

                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                        entry.current
                          ? "border-accent/25 bg-accent/10 text-accent"
                          : "border-line bg-white/[0.025] text-zinc-300"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span
                      className={`inline-flex min-h-8 items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium ${
                        entry.current
                          ? "border-accent/25 bg-accent/[0.08] text-accent-soft"
                          : "border-line bg-white/[0.025] text-muted"
                      }`}
                    >
                      {entry.current ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(163,230,53,0.7)]" />
                      ) : null}
                      {entry.status}
                    </span>
                  </div>

                  <div className="relative mt-6">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                      {entry.stage}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                      {entry.institution}
                    </h3>
                  </div>

                  <dl className="relative mt-6 space-y-4 border-t border-line/80 pt-5">
                    {entry.details.map((detail) => {
                      const DetailIcon = detail.Icon;

                      return (
                        <div
                          key={detail.label}
                          className="flex items-start justify-between gap-4"
                        >
                          <dt className="shrink-0 text-xs text-muted">
                            {detail.label}
                          </dt>
                          <dd
                            className={`flex items-start gap-1.5 text-right text-xs font-medium leading-relaxed sm:text-[13px] ${
                              detail.highlight ? "text-accent-soft" : "text-zinc-200"
                            }`}
                          >
                            {DetailIcon ? (
                              <DetailIcon
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                                aria-hidden="true"
                              />
                            ) : null}
                            <span>{detail.value}</span>
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
