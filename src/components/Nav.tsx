import * as motion from "motion/react-client"
import Link from "next/link"

export default function Nav() {
  return (
    <>
      <motion.nav className="mb-10 pointer-events-auto"
        initial={{ filter: "blur(10px)", opacity: 0, y: -10 }}
        animate={{ filter: "none", opacity: 1, y: 0 }}
      >
        <ul className="flex flex-row gap-8 items-center">
          <Link href="/" className="relative z-50 text-text-2/80 text-md tracking-wide font-medium transition-all ease-in hover:text-text-2/100">home</Link>
          <Link href="/projects" className="relative z-50 text-text-2/80 text-md tracking-wide font-medium transition-all ease-in hover:text-text-2/100">projects</Link>
          <Link href="/random" className="relative z-50 text-text-2/80 text-md tracking-wide font-medium transition-all ease-in hover:text-text-2/100">random</Link>
        </ul>
      </motion.nav>
    </>
  )
}
