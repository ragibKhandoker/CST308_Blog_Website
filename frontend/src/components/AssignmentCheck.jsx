import { author } from '../content/author.js'
import { participants } from '../content/interviews.js'
import { references } from '../content/references.js'
import { requirements as need } from '../content/site.js'
import { articles, introduction } from '../lib/content.js'

// Your progress against the assignment. Only you see it, while "npm run dev" is running.
export default function AssignmentCheck() {
  const count = (section) => references.filter((r) => r.section === section && r.title).length
  const articleRow = (a, i) => [`Article ${i + 1}`, `${a.words} / ${need.articleWords}`, a.words >= need.articleWords * 0.95 && a.words <= need.articleWords * 1.1]
  const rows = [
    ['Your name', author.name ? 'added' : 'missing', Boolean(author.name)],
    ['Introduction', `${introduction.words} words`, introduction.words >= need.introduction.min && introduction.words <= need.introduction.max],
    ...articles.map(articleRow),
    ['Interviews', `${participants.length} of ${need.interviews.min} to ${need.interviews.max}`, participants.length >= need.interviews.min && participants.length <= need.interviews.max],
    ['Course readings', `${count('course')} / ${need.courseReadings}`, count('course') >= need.courseReadings],
    ['External sources', `${count('external')} / ${need.externalSources}`, count('external') >= need.externalSources],
  ]
  return (
    <details className="fixed bottom-4 left-4 z-20 rounded border border-line bg-white text-[0.9375rem] shadow-lg shadow-navy/10 print:hidden">
      <summary className="cursor-pointer px-3.5 py-2 font-semibold">Assignment check: {rows.filter((r) => r[2]).length} of {rows.length}</summary>
      <dl className="px-3.5 pb-3">
        {rows.map(([name, value, ok]) => (
          <div key={name} className="flex justify-between gap-6 py-0.5">
            <dt>{name}</dt>
            <dd className="tabular-nums">{value} {ok && <span aria-label="done">✓</span>}</dd>
          </div>
        ))}
      </dl>
    </details>
  )
}
