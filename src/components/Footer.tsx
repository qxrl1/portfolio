import { Icon } from '@iconify/react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-20 text-text-2/60 font-poppins text-sm font-light pointer-events-auto flex flex-row items-start gap-4 mb-8 justify-between sm:items-center">
      <div className="flex items-center gap-2">
        <span>&copy; 2026</span>
        <ul className="flex gap-2 text-xs text-text-2/50 tracking-wide">
          <Link href="/" className="transition-all ease-in hover:text-text-2/100">home</Link>
          <Link href="/projects" className="transition-all ease-in hover:text-text-2/100">projects</Link>
          <Link href="/random" className="transition-all ease-in hover:text-text-2/100">random</Link>
        </ul>
      </div>

      <div className='flex flex-row items-center gap-2'>
        <Link target="blank" rel="noopener noreferrer" href={"https://www.github.com/qxrl1"}><Icon icon={"akar-icons:github-fill"} /></Link>
        <p className="text-xs">@qxrl1</p>
      </div>
    </footer>
  )
}
