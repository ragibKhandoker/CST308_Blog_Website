// Small helpers that read the .md content files.
const NOTE = /<!--([\s\S]*?)-->/g

export function countWords(text) {
  return text
    .replace(NOTE, '')
    .replace(/\]\([^)]*\)/g, ']')
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length
}

// The part between the two --- lines at the top of an article.
export function splitDetails(raw) {
  const match = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/)
  return match ? [match[0], raw.slice(match[0].length)] : ['', raw]
}

export function parseDetails(block) {
  const details = {}
  for (const line of block.split(/\r?\n/)) {
    const colon = line.indexOf(':')
    if (colon > 0) details[line.slice(0, colon).trim()] = line.slice(colon + 1).trim()
  }
  return details
}

// Cuts text into sections at each "## Heading {120}". {120} is the word target.
export function parseSections(text) {
  return text
    .replace(/\r\n/g, '\n')
    .split(/^(?=## )/m)
    .filter((part) => part.trim())
    .map((part) => {
      const heading = part.match(/^## (.+?)(?:\s*\{(\d+)\})?[ \t]*(?:\n|$)/)
      const content = heading ? part.slice(heading[0].length) : part
      const title = heading ? heading[1] : ''
      return {
        id: title.toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-') || 'text',
        title,
        headingLine: heading ? heading[0].trim() : '',
        target: heading?.[2] ? Number(heading[2]) : null,
        notes: [...content.matchAll(NOTE)].map((m) => m[1].trim()),
        text: content.replace(NOTE, '').trim(),
        words: countWords(content),
      }
    })
}

// Returns the whole file with one section's text replaced. Notes are kept.
export function replaceSection(raw, id, newText) {
  const [details, body] = splitDetails(raw)
  const sections = parseSections(body)
  const target = sections.find((s) => s.id === id)
  if (!target && !(id === 'text' && sections.length === 0)) return null
  if (!target) return newText.trim() + '\n'
  // "## " would start a new section, so headings inside a section become "### ".
  const text = newText.replace(/\r\n/g, '\n').replace(/^##? /gm, '### ').trim()
  const rebuilt = sections.map((s) =>
    [s.headingLine, ...s.notes.map((n) => `<!-- ${n} -->`), s === target ? text && `\n${text}` : s.text && `\n${s.text}`]
      .filter(Boolean)
      .join('\n')
      .trim(),
  )
  return `${details}${details ? '\n' : ''}${rebuilt.join('\n\n')}\n`
}
