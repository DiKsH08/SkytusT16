import { memo } from 'react'

function Card({ title, description, label, accent }) {
  return (
    <article className="group rounded-md border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-200/80 sm:p-7 lg:p-8">
      <div
        className={`mb-6 flex h-12 w-12 items-center justify-center rounded-md text-lg font-bold text-white shadow-lg ${accent}`}
      >
        {label}
      </div>
      <h3 className="text-xl font-bold tracking-normal text-slate-950 transition group-hover:text-teal-700 sm:text-2xl lg:text-xl xl:text-2xl">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base lg:text-sm xl:text-base">
        {description}
      </p>
      <a
        href="#contact"
        className="mt-6 inline-flex text-sm font-semibold text-teal-700 transition hover:text-slate-950"
      >
        Learn more
      </a>
    </article>
  )
}

export default memo(Card)
