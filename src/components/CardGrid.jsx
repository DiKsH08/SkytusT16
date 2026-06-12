import { memo } from 'react'
import Card from './Card'

const cards = [
  {
    title: 'Mobile First',
    description:
      'Start with a clean single-column mobile layout, then enhance spacing and structure as screens grow.',
    label: '01',
    accent: 'bg-teal-600',
  },
  {
    title: 'Small Screens',
    description:
      'Use sm utilities to improve rhythm, button flow, and card spacing on larger phones and compact tablets.',
    label: '02',
    accent: 'bg-indigo-600',
  },
  {
    title: 'Tablet Ready',
    description:
      'Shift the hero into two columns at md while keeping content readable and easy to scan.',
    label: '03',
    accent: 'bg-rose-500',
  },
  {
    title: 'Desktop Grid',
    description:
      'Move the card gallery into a balanced three-column layout at lg for stronger visual density.',
    label: '04',
    accent: 'bg-amber-500',
  },
  {
    title: 'Wide Canvas',
    description:
      'Tune max widths, padding, and typography at xl so the interface feels intentional on large displays.',
    label: '05',
    accent: 'bg-slate-800',
  },
  {
    title: 'Reusable Pieces',
    description:
      'Compose memoized functional components to keep the UI modular, predictable, and easy to extend.',
    label: '06',
    accent: 'bg-cyan-600',
  },
]

function CardGrid() {
  return (
    <section id="layouts" className="bg-slate-50 py-16 sm:py-20 lg:py-24 xl:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10">
        <div id="features" className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
            Breakpoint examples
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl md:text-5xl">
            Six responsive cards, one reusable component.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            The grid moves from one column on mobile to two columns at sm and
            three columns at lg, with refined spacing for xl screens.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:gap-7 lg:grid-cols-3 lg:gap-8 xl:mt-12">
          {cards.map((card) => (
            <Card key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(CardGrid)
