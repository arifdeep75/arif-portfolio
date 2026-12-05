import Image from "next/image";
import { Binary, Workflow } from "lucide-react";

const categories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", icon: "/tech-icons/cplusplus.svg" },
      { name: "C", Icon: Binary },
      { name: "Java", icon: "/tech-icons/java.svg" },
      { name: "JavaScript", icon: "/tech-icons/javascript.svg" },
      { name: "TypeScript", Icon: Workflow },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: "/tech-icons/html5.svg" },
      { name: "CSS3", icon: "/tech-icons/css3.svg" },
      { name: "React.js", icon: "/tech-icons/react.svg" },
      { name: "Next.js", icon: "/tech-icons/nextjs.svg" },
      { name: "Tailwind CSS", icon: "/tech-icons/tailwindcss.svg" },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", icon: "/tech-icons/nodejs.svg" },
      { name: "Express.js", icon: "/tech-icons/express.svg" },
      { name: "MongoDB", icon: "/tech-icons/mongodb.svg" },
      { name: "MySQL", icon: "/tech-icons/mysql.svg" },
    ],
  },
  {
    title: "Mobile Development",
    skills: [
      { name: "React Native", icon: "/tech-icons/reactnative.svg" },
      { name: "Expo", icon: "/tech-icons/expo.svg" },
    ],
  },
  {
    title: "Tools & Core Concepts",
    wide: true,
    skills: [
      { name: "Git", icon: "/tech-icons/git.svg" },
      { name: "GitHub", icon: "/tech-icons/github.svg" },
      { name: "VS Code", icon: "/tech-icons/vscode.svg" },
      { name: "Object-Oriented Programming (OOP)", Icon: Workflow },
      { name: "Data Structures & Algorithms (DSA)", Icon: Binary },
    ],
  },
];

function SkillCard({ name, icon, Icon }) {
  return (
    <li className="group/skill flex min-h-28 min-w-0 flex-col items-center justify-center gap-3 rounded-xl border border-line/80 bg-base/60 px-2 py-4 text-center transition-colors duration-300 hover:border-accent/40 hover:bg-accent/[0.03]">
      {icon ? (
        <Image
          src={icon}
          alt=""
          aria-hidden="true"
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
      ) : (
        <Icon
          className="h-8 w-8 text-muted transition-colors duration-300 group-hover/skill:text-accent"
          aria-hidden="true"
        />
      )}
      <span className="text-pretty text-xs font-medium leading-snug text-muted transition-colors duration-300 group-hover/skill:text-white sm:text-[13px]">
        {name}
      </span>
    </li>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative isolate overflow-hidden border-t border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/[0.035] blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent">
          Skills &amp; Technologies
        </p>
        <h2
          id="skills-heading"
          className="mt-4 max-w-3xl font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
        >
          Technologies I use to build and develop
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[16px]">
          Tools, programming languages, frameworks, and databases I work with
          while building applications.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 lg:gap-6">
          {categories.map((category) => (
            <article
              key={category.title}
              className={`group rounded-2xl border border-line bg-surface/50 p-5 transition-colors duration-300 hover:border-accent/30 sm:p-6 ${
                category.wide ? "md:col-span-2" : ""
              }`}
            >
              <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                {category.title}
              </h3>
              <ul
                aria-label={category.title}
                className={`mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 ${
                  category.wide ? "lg:grid-cols-5" : ""
                }`}
              >
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} {...skill} />
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
