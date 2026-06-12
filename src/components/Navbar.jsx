import { memo, useState } from 'react'

const navLinks = ['Home', 'Features', 'Layouts', 'Contact']

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 md:py-5 lg:px-8 xl:px-10">
        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
        >
          TailwindLayouts
        </a>

        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-slate-600 transition hover:text-teal-600 lg:text-base"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#layouts"
          className="hidden rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600 lg:inline-flex xl:px-6"
        >
          View Cards
        </a>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 md:hidden"
        >
          <span className="text-2xl leading-none">{isOpen ? 'x' : '='}</span>
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-teal-50 hover:text-teal-700"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default memo(Navbar)
