import { memo } from 'react'

function Hero() {
  return (
    <section id="home" className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-2 md:items-center lg:gap-16 lg:px-8 lg:py-24 xl:px-10 xl:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex rounded-md bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700 ring-1 ring-teal-200">
            Mobile first responsive UI
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-normal text-slate-950 sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
            Build layouts that adapt beautifully at every screen size.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg md:text-xl lg:mt-6">
            A modular React and Tailwind CSS example with reusable memoized
            components, crisp spacing, and breakpoint-driven layout shifts.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10">
            <a
              href="#layouts"
              className="rounded-md bg-teal-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-500 hover:shadow-lg sm:w-auto"
            >
              Explore Layouts
            </a>
            <a
              href="#features"
              className="rounded-md border border-slate-300 px-6 py-3 text-center text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 sm:w-auto"
            >
              See Features
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg md:max-w-none">
          <div className="rounded-md border border-slate-200 bg-slate-950 p-4 shadow-2xl shadow-slate-900/20 sm:p-5 lg:p-6">
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400"></span>
              <span className="h-3 w-3 rounded-full bg-amber-300"></span>
              <span className="h-3 w-3 rounded-full bg-teal-400"></span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:gap-4">
              <div className="h-36 rounded-md bg-teal-400 p-4 sm:h-44 md:h-48 xl:h-56">
                <div className="h-4 w-20 rounded bg-white/70"></div>
                <div className="mt-16 h-3 w-28 rounded bg-white/60 sm:mt-24"></div>
              </div>
              <div className="grid gap-3 lg:gap-4">
                <div className="h-20 rounded-md bg-white/10 p-4 ring-1 ring-white/10 sm:h-28 md:h-32">
                  <div className="h-3 w-24 rounded bg-white/40"></div>
                  <div className="mt-4 h-3 w-16 rounded bg-teal-300/80"></div>
                </div>
                <div className="h-20 rounded-md bg-white/10 p-4 ring-1 ring-white/10 sm:h-28 md:h-32">
                  <div className="h-3 w-20 rounded bg-white/40"></div>
                  <div className="mt-4 h-3 w-28 rounded bg-amber-300/80"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(Hero)
