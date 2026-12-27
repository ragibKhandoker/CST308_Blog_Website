import { Search } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Seo from '../components/Seo.jsx'
import { themes } from '../content/homepage.js'
import { articles } from '../lib/content.js'

export default function Articles() {
  // The search and the filter live in the address, so a filtered page can be shared.
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const theme = params.get('theme') ?? ''

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = articles.filter((article) => {
    if (theme && !article.themes.includes(theme)) return false
    const text = [article.title, article.subtitle, article.description, article.category, ...article.themes, ...article.sections.flatMap((s) => [s.title, s.text])].join(' ').toLowerCase()
    return words.every((word) => text.includes(word))
  })

  return (
    <>
      <Seo title="Articles" />
      <PageHeader title="Articles" image="article-1"><p>Two articles, best read in order.</p></PageHeader>
      <div className="wrap py-12 lg:py-16">
        <search className="block border-b border-line pb-8">
          <label className="relative block max-w-xl">
            <span className="sr-only">Search articles</span>
            <Search aria-hidden="true" size={20} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                update('q', e.target.value)
              }}
              placeholder="Search articles"
              className="w-full rounded border border-[#a9b1b8] bg-white py-3 pr-4 pl-12 text-lg placeholder:text-muted"
            />
          </label>
          <div role="group" aria-label="Filter by theme" className="mt-5 flex gap-2 max-sm:-mx-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:py-1 sm:flex-wrap">
            {['', ...themes.map((t) => t.name)].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={theme === name}
                onClick={() => update('theme', name)}
                className={`min-h-11 shrink-0 rounded border px-3.5 py-1.5 text-[0.9375rem] font-medium transition-colors ${
                  theme === name ? 'border-navy bg-navy text-white' : 'border-line bg-white hover:border-teal hover:text-teal'
                }`}
              >
                {name || 'All themes'}
              </button>
            ))}
          </div>
        </search>
        <p role="status" className="mt-6 text-muted">
          {results.length === 1 ? '1 article' : `${results.length} articles`}
        </p>
        <div className="mt-6 space-y-16 lg:space-y-20">
          {results.map((article) => <ArticleCard key={article.slug} article={article} wide heading="h2" />)}
        </div>
        {results.length === 0 && (
          <div className="py-8">
            <p className="text-xl">No article matches your search.</p>
            <button type="button" onClick={() => {
                setQuery('')
                setParams({}, { replace: true })
              }} className="mt-3 min-h-11 font-semibold text-teal underline underline-offset-4">Clear search and filter</button>
          </div>
        )}
      </div>
    </>
  )
}
