// Turns one entry of references.js into an APA 7 reference.
const end = (text) => (/[.?!]$/.test(text) ? text : `${text}.`)

export default function Reference({ item }) {
  const { kind, author, year, title, container, volume, pages, publisher, url } = item
  const date = `(${year || 'n.d.'}).`
  const name = kind === 'article' || kind === 'chapter' ? end(title) : <em>{end(title)}</em>
  const [, number, issue] = volume?.match(/^([^(]*)(\(.*\))?$/) ?? []
  return (
    <p className="pl-8 -indent-8">
      {author ? <>{end(author)} {date} {name}</> : <>{name} {date}</>}{' '}
      {kind === 'article' && container && (
        <><em>{container}{number && `, ${number}`}</em>{issue}{pages && `, ${pages}`}. </>
      )}
      {kind === 'chapter' && container && <>{container}{pages && ` (pp. ${pages})`}. </>}
      {kind === 'web' && container && <>{end(container)} </>}
      {publisher && <>{end(publisher)} </>}
      {url && <a href={url} className="break-all">{url}</a>}
    </p>
  )
}

// APA order: alphabetical by author, or by title when there is no author.
const sortKey = (item) => (item.author || item.title).replace(/^(the|a|an) /i, '').toLowerCase()
export const sortReferences = (list) =>
  [...list].sort((a, b) => sortKey(a).localeCompare(sortKey(b)) || String(a.year).localeCompare(String(b.year)))
