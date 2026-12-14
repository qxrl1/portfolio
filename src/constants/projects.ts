import { TECH } from "./technologies"

export interface IProject {
  title: string,
  description: string,
  techs: TECH[]
  url: string
};

const projects: IProject[] = [
  { 
    title: "theosis",
    description: "An internal cheat for Insurgency 2014",
    techs: [TECH.CPP, TECH.CMAKE],
    url: "https://github.com/qxrl1/theosis"
  },
  { 
    title: "CareerSearcher",
    description: "Job Scrapper",
    techs: [TECH.CSHARP, TECH.REACT, TECH.TYPESCRIPT, TECH.SQLSERVER],
    url: "https://github.com/qxrl1/CareerSearcher"
  },
  { 
    title: "Portfolio",
    description: "portfolio",
    techs: [TECH.REACT, TECH.TYPESCRIPT, TECH.NEXTJS],
    url: "https://github.com/qxrl1/portfolio"
  },
  
]

export default projects
