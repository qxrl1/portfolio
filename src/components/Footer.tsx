import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-20 text-text-2/60 font-poppins text-sm font-light pointer-events-auto flex justify-between items-center mb-8">
      <div className="flex items-center gap-2">
        <span>&copy; 2026</span>
        <ul className="flex gap-2 text-xs">
          <a href="#" className="text-text-2/50 text-xs tracking-wide transition-all ease-in hover:text-text-2/100">home</a>
          <a href="#" className="text-text-2/50 text-xs tracking-wide transition-all ease-in hover:text-text-2/100">projects</a>
          <a href="#" className="text-text-2/50 text-xs tracking-wide transition-all ease-in hover:text-text-2/100">random</a>
        </ul>
      </div>

      <p className="text-xs">@qxrl1</p>
    </footer>
  )
}
