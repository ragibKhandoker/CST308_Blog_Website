import EditableText from './EditableText.jsx'
import TableOfContents from './TableOfContents.jsx'

// Long text with a table of contents beside it.
// "after" adds extra content below a section: { 'section-id': <Something /> }
export default function LongPage({ file, sections, onCount, after = {}, aside, children }) {
  return (
    <div className="wrap grid gap-x-16 gap-y-10 py-14 lg:grid-cols-[17rem_minmax(0,43rem)] lg:py-20 xl:gap-x-24">
      <div className="space-y-8 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto lg:pr-2">
        {aside}
        <TableOfContents sections={sections} />
      </div>
      <div className="prose-text min-w-0">
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{section.title}</h2>
            <EditableText file={file} section={section} onCount={onCount} />
            {after[section.id]}
          </section>
        ))}
        {children}
      </div>
    </div>
  )
}
