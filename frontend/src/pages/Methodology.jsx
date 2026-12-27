import LongPage from '../components/LongPage.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Seo from '../components/Seo.jsx'
import { participants } from '../content/interviews.js'
import { methodology } from '../lib/content.js'

function Participants() {
  if (participants.length === 0) {
    return <p className="mt-6 font-sans text-base text-muted">No interview has been added yet.</p>
  }
  return (
    <ul className="not-prose mt-6 divide-y divide-line border-y border-line font-sans text-base">
      {participants.map((p) => (
        <li key={p.name} className="py-4">
          <strong className="text-lg">{p.name}</strong>
          <p>{p.background}</p>
          <p className="text-muted">{[p.format, p.duration, p.date].filter(Boolean).join(', ')}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Methodology() {
  return (
    <>
      <Seo title="Research Methodology" />
      <PageHeader title="Research Methodology" image="methodology">
        <p>How the interviews and the reading are planned and carried out.</p>
      </PageHeader>
      <LongPage file="methodology.md" sections={methodology} after={{ 'participant-information': <Participants /> }} />
    </>
  )
}
