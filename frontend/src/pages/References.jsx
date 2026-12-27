import PageHeader from '../components/PageHeader.jsx'
import Reference, { sortReferences } from '../components/Reference.jsx'
import Seo from '../components/Seo.jsx'
import { references } from '../content/references.js'
import { requirements } from '../content/site.js'

const groups = [
  { key: 'course', title: 'Section\u00a0A: Course Readings', needed: requirements.courseReadings },
  { key: 'external', title: 'Section\u00a0B: External Sources', needed: requirements.externalSources },
]

export default function References() {
  return (
    <>
      <Seo title="References" />
      <PageHeader title="References" image="references"><p>Sources in APA 7 style.</p></PageHeader>
      <div className="wrap space-y-16 py-14 lg:py-20">
        {groups.map(({ key, title, needed }) => {
          const items = sortReferences(references.filter((r) => r.section === key && r.title))
          const missing = Math.max(0, needed - items.length)
          return (
            <section key={key} className="grid gap-x-16 gap-y-6 lg:grid-cols-[17rem_minmax(0,46rem)] xl:gap-x-24">
              <h2 className="section-title">{title}</h2>
              <div className="prose-text">
                {items.length === 0 && !import.meta.env.DEV && <p className="text-muted">This list is being prepared.</p>}
                <ul className="not-prose divide-y divide-line">
                  {items.map((item) => (
                    <li key={item.id} className="py-5 first:pt-0">
                      <Reference item={item} />
                      {item.annotation && <p className="mt-3 pl-8 font-sans text-base">{item.annotation}</p>}
                    </li>
                  ))}
                  {import.meta.env.DEV && Array.from({ length: missing }, (_, i) => (
                    <li key={i} className="py-4 font-sans text-base text-muted print:hidden">
                      [{items.length + i + 1} of {needed}] Author. (Year). Title. Journal or publisher. DOI or URL
                    </li>
                  ))}
                </ul>
                {import.meta.env.DEV && missing > 0 && (
                  <p className="mt-4 font-sans text-base text-muted print:hidden">Add your real sources in src/content/references.js.</p>
                )}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
