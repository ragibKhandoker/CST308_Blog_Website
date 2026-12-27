import EditableText from '../components/EditableText.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Seo from '../components/Seo.jsx'
import { author } from '../content/author.js'
import { site } from '../content/site.js'
import { authorDescription } from '../lib/content.js'

const dev = import.meta.env.DEV
const studentId = author.showStudentIdOnWebsite ? author.studentId : ''

const details = [
  ['Student name', author.name || (dev && '[Add in src/content/author.js]')],
  ['Student ID', studentId || (dev && (author.studentId ? '[Hidden from visitors]' : '[Add in src/content/author.js]'))],
  ['University', site.university],
  ['Course', `${site.courseCode}: ${site.courseName}`],
  ['Course instructor', site.instructor],
  ['Term', site.term],
  ['Project type', site.projectType],
  ['Project title', site.title],
].filter(([, value]) => value)

export default function AboutAuthor() {
  return (
    <>
      <Seo title="About the Author" />
      <PageHeader title="About the Author" image="about-author">
        <p>{[author.name, site.university].filter(Boolean).join(', ')}</p>
      </PageHeader>
      <div className="wrap space-y-16 py-14 lg:py-20">
        <section className="grid gap-x-16 gap-y-6 lg:grid-cols-[17rem_minmax(0,46rem)] xl:gap-x-24">
          <h2 className="section-title">Academic Profile</h2>
          <dl className="divide-y divide-line">
            {details.map(([term, value]) => (
              <div key={term} className="grid gap-x-8 gap-y-0.5 py-4 first:pt-0 sm:grid-cols-[12rem_1fr]">
                <dt className="text-muted">{term}</dt>
                <dd className={String(value).startsWith('[') ? 'text-muted' : 'font-medium'}>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="grid gap-x-16 gap-y-6 lg:grid-cols-[17rem_minmax(0,46rem)] xl:gap-x-24">
          <h2 className="section-title">About the Project</h2>
          <div className="prose-text"><EditableText file="author-description.md" section={authorDescription} /></div>
        </section>
      </div>
    </>
  )
}
