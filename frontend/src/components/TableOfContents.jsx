import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function TableOfContents({ sections, label = 'On this page' }) {
  const [open, setOpen] = useState(false) // phones and tablets only: the list starts closed
  const [current, setCurrent] = useState(sections[0]?.id)

  // Highlights the section you are reading.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-15% 0px -70% 0px' },
    )
    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <nav aria-label={label} className="max-lg:rounded max-lg:border max-lg:border-line max-lg:bg-white print:hidden">
      <p className="font-semibold max-lg:hidden">{label}</p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="contents-list"
        onClick={() => setOpen(!open)}
        className="flex min-h-12 w-full items-center justify-between gap-4 px-4 text-left font-semibold lg:hidden"
      >
        {label}
        <ChevronDown aria-hidden="true" size={20} className={open ? 'rotate-180' : ''} />
      </button>
      <ol id="contents-list" className={`border-line max-lg:border-t max-lg:py-2 lg:mt-3 lg:block lg:border-l ${open ? '' : 'hidden'}`}>
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={current === id ? 'location' : undefined}
              className={`block border-l-2 px-4 py-3 text-[0.9375rem] lg:-ml-px lg:py-1.5 lg:pr-0 leading-snug no-underline transition-colors ${
                current === id ? 'border-teal font-semibold text-teal-dark' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
