import Footer from '@/src/components/Footer'
import Nav from '@/src/components/Nav'
import Project from '@/src/components/Project'
import projects, { IProject } from '@/src/constants/projects'
import * as motion from "motion/react-client"


export default function Projects() {
  return (
    <main className="relative px-50 py-14 z-10">
      <Nav />

      <motion.section className="mt-12 pt-10"
        initial={{ filter: "blur(10px)", opacity: 0, y: -2 }}
        animate={{ filter: "none", opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-poppin text-text-2 tracking-wide">Projects</h2>

        <motion.ul className="grid-cols-3 gap-5 inline-grid mt-3"
        >
          {projects.map((v: IProject, k) => (
            <motion.li
              key={k}
              initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.25, margin: "-40px" }}
              transition={{ duration: 0.3, ease: "easeOut", delay: (k % 2) * 0.2 }}
            >
              <motion.div whileHover={{ y: -5 }}>
                <Project title={v.title} description={v.description} techs={v.techs} url={v.url} />
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>

      </motion.section>
      <Footer />
    </main>
  )
}


















// export default function Projects() {
//   return (
//     <main className="relative px-50 py-14 z-10">
//       <Nav />

//       <motion.section className="mt-12 pt-10"
//         initial={{ filter: "blur(10px)", opacity: 0, y: -2 }}
//         animate={{ filter: "none", opacity: 1, y: 0 }}
//       >
//         <h2 className="text-2xl font-poppin text-text-2 tracking-wide">Projects</h2>

//         <motion.ul className="grid-cols-3 gap-8 inline-grid mt-3"
//         >
//           {Array.from({ length: 10 }, (v, k) => (
//             <motion.li
//               key={k}
//               initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
//               whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//               viewport={{ once: true, amount: 0.25, margin: "-40px" }}
//               transition={{ duration: 0.3, ease: "easeOut", delay: (k % 2) * 0.2 }}
//             >
//               <motion.div
//                 whileHover={{ y: -5 }}
//               >
//                 <Project />
//               </motion.div>
//             </motion.li>
//           ))}
//         </motion.ul>

//       </motion.section>
//     </main>
//   )
// }


