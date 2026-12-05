import {
  Atom,
  Binary,
  Braces,
  Coffee,
  Database,
  FileCode2,
  GitBranch,
  Hexagon,
  Leaf,
  Paintbrush,
  Rocket,
  Route,
  Server,
  Smartphone,
  SquareCode,
  Wind,
} from "lucide-react";
import GithubIcon from "./icons/GithubIcon";

const technologies = [
  { name: "C++", Icon: Binary },
  { name: "Java", Icon: Coffee },
  { name: "JavaScript", Icon: Braces },
  { name: "HTML5", Icon: FileCode2 },
  { name: "CSS3", Icon: Paintbrush },
  { name: "React.js", Icon: Atom },
  { name: "Next.js", Icon: Hexagon },
  { name: "Tailwind CSS", Icon: Wind },
  { name: "Node.js", Icon: Server },
  { name: "Express.js", Icon: Route },
  { name: "MongoDB", Icon: Leaf },
  { name: "MySQL", Icon: Database },
  { name: "React Native", Icon: Smartphone },
  { name: "Expo", Icon: Rocket },
  { name: "Git", Icon: GitBranch },
  { name: "GitHub", Icon: GithubIcon },
  { name: "VS Code", Icon: SquareCode },
];

function TechGroup({ hidden = false }) {
  return (
    <ul
      aria-hidden={hidden ? "true" : undefined}
      className="flex w-max shrink-0 items-center"
    >
      {technologies.map(({ name, Icon }) => (
        <li
          key={name}
          className="group/item flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line/80 bg-white/[0.02] text-muted transition-colors duration-300 group-hover/item:border-accent/40 group-hover/item:text-accent">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-[13px] font-medium tracking-tight text-muted transition-colors duration-300 group-hover/item:text-white sm:text-sm">
            {name}
          </span>
          <span
            aria-hidden="true"
            className="mx-6 h-1 w-1 rounded-full bg-line sm:mx-8"
          />
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="relative overflow-hidden py-10 sm:py-12"
    >
      <div className="marquee-viewport relative flex overflow-hidden">
        <div className="marquee-track flex w-max items-center">
          <TechGroup />
          <TechGroup hidden />
        </div>
      </div>
    </section>
  );
}
