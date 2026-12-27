import { Pencil } from 'lucide-react'
import { useRef, useState } from 'react'
import Markdown from 'react-markdown'
import { countWords } from '../lib/text.js'

const QUOTE = '\n\n> "Exact words from the recording"\n>\n> Participant A\n\n'
const CITATION = ' (Author, Year)'

// Shows the text of one section.
// While you run "npm run dev" it also shows your notes and a Write button that
// saves into src/content/<file>. Visitors of the published website see only the text.
export default function EditableText({ file, section, onCount }) {
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState('')
  const box = useRef(null)
  const editing = draft !== null
  const label = section.title || 'Introduction'

  if (!import.meta.env.DEV) {
    return section.text ? <Markdown>{section.text}</Markdown> : <p className="text-muted">This section is being prepared.</p>
  }

  const change = (text) => {
    setDraft(text)
    onCount?.(section.id, countWords(text))
  }
  const close = () => {
    setDraft(null)
    setError('')
    onCount?.(section.id, null)
  }
  const insert = (text) => {
    const { selectionStart, selectionEnd } = box.current
    change(draft.slice(0, selectionStart) + text + draft.slice(selectionEnd))
    box.current.focus()
  }
  const save = async () => {
    try {
      const response = await fetch('/__save-content', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ file, section: section.id, text: draft }),
      })
      if (!response.ok) throw new Error()
      close()
    } catch {
      setError('Not saved. Check that "npm run dev" is still running, then try again.')
    }
  }

  const words = editing ? countWords(draft) : section.words
  const count = section.target ? `${words} / ${section.target} words` : `${words} words`
  const small = 'rounded border border-line bg-white px-3 py-1.5 font-medium hover:border-teal hover:text-teal'

  return (
    <>
      {section.text && !editing && <Markdown>{section.text}</Markdown>}
      <div className="not-prose mt-4 rounded border border-dashed border-[#a9b8b8] bg-white p-4 font-sans text-base leading-normal print:hidden">
        {section.notes.length > 0 && (editing || !section.text) && (
          <ul className="mb-3 list-disc space-y-1 pl-5 text-muted">
            {section.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        )}
        {editing && (
          <>
            <textarea
              ref={box}
              autoFocus
              value={draft}
              onChange={(e) => change(e.target.value)}
              aria-label={`Text for ${label}`}
              rows={10}
              className="w-full resize-y rounded border border-line bg-paper p-3 font-serif text-lg leading-relaxed"
            />
            <div className="mt-2 mb-3 flex flex-wrap gap-2 text-[0.9375rem]">
              <button type="button" className={small} onClick={() => insert(QUOTE)}>Add interview quotation</button>
              <button type="button" className={small} onClick={() => insert(CITATION)}>Add APA citation</button>
            </div>
          </>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {editing ? (
            <div className="flex gap-2">
              <button type="button" onClick={save} className="rounded bg-teal px-4 py-1.5 font-semibold text-white hover:bg-teal-dark">Save</button>
              <button type="button" onClick={close} className={small}>Cancel</button>
            </div>
          ) : (
            <button type="button" onClick={() => setDraft(section.text)} className="flex items-center gap-2 font-semibold text-teal hover:text-teal-dark">
              <Pencil aria-hidden="true" size={16} />
              {section.text ? 'Edit' : 'Write'} <span className="sr-only">{label}</span>
            </button>
          )}
          <span className="text-muted tabular-nums" aria-live="polite">{count}</span>
        </div>
        {error && <p role="alert" className="mt-2 text-[#9a4321]">{error}</p>}
      </div>
    </>
  )
}
