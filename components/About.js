import { BookOpen, CalendarDays, Code2, Share2, Target } from "lucide-react";
import Reveal from "./Reveal";

const cards = [
  {
    icon: Code2,
    title: "What I Build",
    description:
      "Modern, responsive web applications with clean interfaces, reusable components, and practical functionality.",
  },
  {
    icon: Share2,
    title: "What I Work With",
    description:
      "HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, MongoDB, MySQL, React Native, Expo, C, Java, Git, GitHub, OOP, and DSA.",
  },
  {
    icon: Target,
    title: "Where I'm Headed",
    description:
      "Growing as a Full Stack Developer, improving my engineering skills, and contributing to meaningful software projects.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden border-t border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/[0.04] blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent">
            About Me
          </p>
          <h2
            id="about-heading"
            className="mt-4 max-w-xl font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
          >
            Turning ideas into practical digital experiences
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Story */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="space-y-5 text-[15px] leading-relaxed text-muted sm:text-[16px]">
                <p>
                  Hi, I&apos;m Md. Arif Shahriar Deep, a Full Stack Developer and
                  Computer Science and Engineering student at NITER. I&apos;m
                  passionate about building modern, responsive web applications
                  and creating useful digital experiences.
                </p>
                <p>
                  I work with JavaScript and modern web technologies, with an
                  interest in both frontend and backend development. I enjoy
                  learning how applications work end to end, from designing user
                  interfaces to handling application logic and databases.
                </p>
                <p>
                  Through hands-on development on projects like BookNook,
                  HireLoop and MessMate, I have been developing my practical
                  programming skills, problem-solving abilities, and
                  understanding of software development. I&apos;m continuously
                  learning and looking for opportunities to contribute to
                  real-world projects and grow as a developer.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8 rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                <div className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      Academic Background
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      B.Sc. in Computer Science and Engineering at National
                      Institute of Textile Engineering and Research (NITER).
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      Expected Graduation: February 2029
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Focus cards */}
          <div className="space-y-6 lg:col-span-5 lg:col-start-8">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={index * 100}>
                  <article className="group rounded-2xl border border-line bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/30 sm:p-7">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {card.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
