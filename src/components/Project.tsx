import { Icon } from "@iconify/react"
import { GlowingEffect } from './ui/glowing-effect'
import { TECH } from "../constants/technologies";
import Link from "next/link";

const techsIcon: Record<TECH, { name: string, icon: string }> = {
  [TECH.CPP]: { name: "C++", icon: "devicon:cplusplus" },
  [TECH.CSHARP]: { name: "C#", icon: "devicon:csharp" },
  [TECH.CMAKE]: { name: "CMake", icon: "devicon:cmake" },
  [TECH.TYPESCRIPT]: { name: "TypeScript", icon: "skill-icons:typescript" },
  [TECH.JAVASCRIPT]: { name: "JavaScript", icon: "skill-icons:javascript" },
  [TECH.LUA]: { name: "Lua", icon: "devicon:lua" },
  [TECH.REACT]: { name: "React", icon: "catppuccin:javascript-react" },
  [TECH.NEXTJS]: { name: "Next.js", icon: "devicon:nextjs" },
  [TECH.POSTGRESQL]: { name: "PostgreSQL", icon: "devicon:postgresql" },
  [TECH.SQLSERVER]: { name: "MSSQL", icon: "devicon:microsoftsqlserver" }
};

interface ProjectProps {
  title: string,
  description: string,
  techs: TECH[]
  url: string
}

export default function Project(props: ProjectProps) {
  return (
    <div className='text-text-2 rounded-md p-3 outline outline-[#202020] border-[#222222] shadow '>
      <GlowingEffect
        blur={0}
        borderWidth={1}
        spread={80}
        glow={true}
        disabled={false}
        proximity={50}
        inactiveZone={0.01}
        variant='white' />

      <div className='relative bg-[#181818] px-2 py-1 rounded-md outline outline-[#252525] min-w-60 w-full'>
        <GlowingEffect
          blur={0.5}
          borderWidth={1}
          spread={30}
          glow={true}
          disabled={false}
          proximity={50}
          inactiveZone={0.01}
          variant='white' />
        <div className='flex flex-col gap-0'>
          <Link target="blank" rel="noopener noreferrer" href={props.url} className='text-poppins font-medium top-0 bottom-0 p-0 m-0'>{props.title}</Link>
          <p className='text-inter font-light text-text-2/50 text-sm '>{props.description}</p>
        </div>

        <div className='flex mt-2 mb-1 gap-1.5 items-center flex-wrap'>

          {props.techs.map((v: TECH, i) => (
            <div key={i} className='outline rounded outline-[#303030] shadow-sm shadow-foreground'>
              <span className="flex items-center gap-1.5 px-1.5 py-1 text-[10px] font-inter font-light text-text-2/70 transition-colors duration-300">
                <Icon icon={techsIcon[v].icon} width={"14px"} className="opacity-70" />
                {techsIcon[v].name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
