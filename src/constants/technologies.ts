export interface Technology {
  name: string;
  icon: string;
}

export const technologies: Technology[] = [
  { name: "C++", icon: "devicon:cplusplus" },
  { name: "C#", icon: "devicon:csharp" },
  { name: "TypeScript", icon: "skill-icons:typescript" },
  { name: "JavaScript", icon: "skill-icons:javascript" },
  { name: "Lua", icon: "devicon:lua" },
  { name: "React", icon: "catppuccin:javascript-react" },
]

export enum TECH {
  CPP,
  CSHARP,
  CMAKE,
  TYPESCRIPT,
  JAVASCRIPT,
  LUA,
  REACT,
  NEXTJS,
  POSTGRESQL,
  SQLSERVER
}
