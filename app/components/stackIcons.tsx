import type { IconType } from "react-icons";
import { TbBrandCSharp } from "react-icons/tb";
import {
  SiCplusplus,
  SiDocker,
  SiElectron,
  SiExpress,
  SiFigma,
  SiGit,
  SiLaravel,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiUnity,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export type StackIcon = {
  Icon: IconType;
  color: string;
};

const STACK_ICONS: Record<string, StackIcon> = {
  React: { Icon: SiReact, color: "#61DAFB" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "Next.js": { Icon: SiNextdotjs, color: "currentColor" },
  Laravel: { Icon: SiLaravel, color: "#FF2D20" },
  Python: { Icon: SiPython, color: "#3776AB" },
  "C++": { Icon: SiCplusplus, color: "#00599C" },
  Express: { Icon: SiExpress, color: "currentColor" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  Prisma: { Icon: SiPrisma, color: "currentColor" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  Unity: { Icon: SiUnity, color: "currentColor" },
  "C#": { Icon: TbBrandCSharp, color: "#512BD4" },
  Electron: { Icon: SiElectron, color: "#47848F" },
  Git: { Icon: SiGit, color: "#F05032" },
  "VS Code": { Icon: VscVscode, color: "#007ACC" },
  Figma: { Icon: SiFigma, color: "#F24E1E" },
  Postman: { Icon: SiPostman, color: "#FF6C37" },
  Vercel: { Icon: SiVercel, color: "currentColor" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
};

export function getStackIcon(label: string): StackIcon | null {
  return STACK_ICONS[label] ?? null;
}
