import {
  ArrowUpRight,
  ArrowUp,
  BriefcaseBusiness,
  Download,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import ContactForm from "./ContactForm";
import CurrentYear from "./CurrentYear";
import GithubIcon from "./icons/GithubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";

const githubUrl = "https://github.com/arifdeep75";
const linkedinUrl = "https://www.linkedin.com/in/arifdeep75/";
const emailAddress = "arifdeep75@gmail.com";
const emailDeliveryConfigured = Boolean(
  process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL,
);

function InfoCard({ icon: Icon, label, children }) {
  return (
    <article className="rounded-2xl border border-line bg-surface/60 p-4 transition-colors duration-300 hover:border-accent/25">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.025] text-accent">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            {label}
          </p>
          <div className="mt-1.5 text-sm leading-relaxed text-zinc-200">
            {children}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Contact() {
  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative isolate overflow-hidden border-t border-line/60"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent">
              Get in Touch
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
            >
              Let&apos;s Build Something{" "}
              <span className="text-accent">Great</span> Together.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[16px]">
              Have an opportunity, a project idea, or just want to connect?
              I&apos;d love to hear from you.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                  Let&apos;s Connect
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  I&apos;m always interested in connecting with developers,
                  recruiters, and teams working on meaningful software
                  products.
                </p>
              </div>

              <article className="rounded-2xl border border-accent/25 bg-accent/[0.035] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <BriefcaseBusiness
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                      Availability
                    </p>
                    <p className="mt-1.5 font-medium text-white">
                      Open to Internship Opportunities
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                  Interested in
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {[
                    "Full Stack Developer Internships",
                    "Software Engineering Internships",
                    "Junior Web Developer Opportunities",
                  ].map((opportunity) => (
                    <li
                      key={opportunity}
                      className="flex items-start gap-2 text-sm leading-relaxed text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {opportunity}
                    </li>
                  ))}
                </ul>
              </article>

              <div className="grid gap-3 sm:grid-cols-2">
                <InfoCard icon={MapPin} label="Location">
                  Bangladesh
                </InfoCard>
                <InfoCard icon={GraduationCap} label="Education">
                  Computer Science and Engineering — NITER
                </InfoCard>
                <InfoCard icon={GithubIcon} label="GitHub">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 break-all transition-colors hover:text-accent"
                  >
                    github.com/arifdeep75
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </InfoCard>
                <InfoCard icon={Mail} label="Email">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="break-all transition-colors hover:text-accent"
                  >
                    {emailAddress}
                  </a>
                </InfoCard>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/resume_of_Deep.pdf"
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface/60 px-4 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-accent/40 hover:text-accent"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface/60 text-zinc-300 transition-colors duration-300 hover:border-accent/40 hover:text-accent"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <ContactForm
              emailDeliveryConfigured={emailDeliveryConfigured}
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-line/70 bg-surface/20">
        <div className="mx-auto max-w-7xl px-5 pb-6 pt-12 sm:px-8 lg:px-10 lg:pt-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr] lg:gap-12">
            <div className="max-w-sm">
              <a
                href="#home"
                aria-label="DEEP.DEV — Back to home"
                className="group inline-flex items-center gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgba(163,230,53,0.45)]"
                />
                <span className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-accent">
                  DEEP<span className="text-accent">.</span>DEV
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                Building modern digital experiences with clean code and
                thoughtful design.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.04] px-3 py-2 text-xs font-medium text-zinc-300">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                Open to Internship Opportunities
              </div>
            </div>

            <nav aria-label="Footer quick navigation">
              <h2 className="font-display text-sm font-semibold text-white">
                Quick Navigation
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
                {[
                  ["Home", "#home"],
                  ["About", "#about"],
                  ["Skills", "#skills"],
                  ["Services", "#services"],
                  ["Projects", "#projects"],
                  ["Education", "#education"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-sm text-muted transition-colors duration-200 hover:text-accent focus-visible:text-accent"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-2 lg:col-span-1">
              <h2 className="font-display text-sm font-semibold text-white">
                Connect
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    label: "GitHub",
                    href: githubUrl,
                    Icon: GithubIcon,
                    external: true,
                  },
                  {
                    label: "LinkedIn",
                    href: linkedinUrl,
                    Icon: LinkedinIcon,
                    external: true,
                  },
                  {
                    label: "Email",
                    href: `mailto:${emailAddress}`,
                    Icon: Mail,
                    external: false,
                  },
                ].map(({ label, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group inline-flex min-h-10 items-center gap-3 rounded-xl text-sm text-muted transition-colors duration-200 hover:text-accent"
                    >
                      <Icon className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-accent" />
                      {label}
                      {external ? (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-line/70 pt-5 text-center sm:text-left md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-muted">
              © <CurrentYear /> Deep. All rights reserved.
            </p>
            <p className="text-xs text-muted">
              Designed &amp; Built with care by Deep.
            </p>
            <a
              href="#home"
              className="group inline-flex min-h-10 items-center justify-center gap-2 self-center rounded-lg px-2 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:text-accent focus-visible:text-accent md:self-auto"
            >
              Back to Top
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
