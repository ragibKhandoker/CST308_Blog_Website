import { useEffect, useState } from 'react'

export default function TableOfContents({ sections, label = 'On this page' }) {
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
    <nav aria-label={label} className="print:hidden">
      <p className="font-semibold">{label}</p>
      <ol className="mt-3 border-l border-line">
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id ? 'location' : undefined}
              className={`-ml-px block border-l-2 py-1.5 pl-4 text-[0.9375rem] leading-snug no-underline transition-colors ${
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
