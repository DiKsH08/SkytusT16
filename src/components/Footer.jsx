import { memo } from 'react'

function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 xl:px-10">
        <p className="font-medium text-slate-700">
          Responsive layouts with ReactJS and Tailwind CSS.
        </p>
        <div className="flex flex-wrap gap-4 sm:gap-6">
          <a href="#home" className="transition hover:text-teal-700">
            Home
          </a>
          <a href="#features" className="transition hover:text-teal-700">
            Features
          </a>
          <a href="#layouts" className="transition hover:text-teal-700">
            Layouts
          </a>
        </div>
      </div>
    </footer>
  )
}

export default memo(Footer)
