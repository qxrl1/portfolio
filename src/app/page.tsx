import Technology from "../components/Technology";
import { technologies } from "../constants/technologies";
import ShinyText from "../components/ShinyText";
import DitherVeil from "../components/DitherVeil";
import Nav from "../components/Nav";
import * as motion from "motion/react-client"
import Project from "../components/Project";
import Footer from "../components/Footer";
import projects, { IProject } from "../constants/projects";

export default function Home() {

  return (
    <>

      <div className="absolute top-0 right-0 w-full sm:w-[70vw] h-screen z-0 overflow-hidden">
        <DitherVeil
          revealRadius={140}
          src={"/image.jpg"}
          pattern="bayer"
          palette="duotone"
          pixelSize={1}
          className="object-cover [mask-image:radial-gradient(ellipse_57.625%_73.945%_at_60%_25.59%,black_0%,transparent_83.4%)]
        opacity-50 absolute !w-full !h-full inset-0"
        />
      </div>

      <main className="relative mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-8 sm:py-14 lg:px-16 xl:px-24 2xl:px-32 z-10 pointer-events-none">
        <Nav />

        <motion.div className="flex flex-col text-white"
          initial={{ filter: "blur(10px)", opacity: 0, y: -2 }}
          animate={{ filter: "none", opacity: 1, y: 0 }}
        >
          <div className="flex flex-col justify-center items-start">
            <ShinyText className="text-4xl tracking-wide">Name</ShinyText>
            <p className="text-text-3 text-md tracking-wide">Software Engineer - São Paulo</p>
          </div>

          <div className="flex flex-col justify-center items-start mt-10 break-after-auto w-full sm:w-3/4 lg:w-1/2">
            <p className="text-text-3 text-lg tracking-wider font-medium">
              I{"'"}m a Software Engineer and Reverse Engineer —
              I like to build things and web development.
            </p>
          </div>
        </motion.div>

        <motion.div className="flex flex-col text-white mt-15"
          initial={{ filter: "blur(10px)", opacity: 0, y: -10 }}
          animate={{ filter: "none", opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-inter text-text-2 tracking-wide">
            Technologies
          </h1>

          <motion.section className="flex flex-row gap-3 mt-2 flex-wrap pointer-events-auto"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            {technologies.map((tech, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 7 }}
                variants={{ visible: { opacity: 1, y: 0 } }}
              >
                <Technology key={tech.name} name={tech.name} icon={tech.icon} />
              </motion.div>
            ))}
          </motion.section>
        </motion.div>

        <motion.section className="mt-12 pt-10"
          initial={{ filter: "blur(10px)", opacity: 0, y: -2 }}
          animate={{ filter: "none", opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-poppin text-text-2 tracking-wide">Projects</h2>

          <motion.ul className="inline-grid grid-cols-1 gap-5 mt-3 pointer-events-auto sm:grid-cols-2 sm:gap-8"
          >
            {projects.map((v: IProject, k) => (
              <motion.li
                key={k}
                initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.25, margin: "-40px" }}
                transition={{ duration: 0.3, ease: "easeOut", delay: (k % 2) * 0.2 }}
              >
                <motion.div
                  whileHover={{ y: -5 }}
                >
                  <Project title={v.title} description={v.description} techs={v.techs} url={v.url} />
                </motion.div>
              </motion.li>
            ))}
          </motion.ul>

        </motion.section>

        <Footer />
      </main >

    </>
  );
}
