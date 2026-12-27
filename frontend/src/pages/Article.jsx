import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard.jsx'
import LongPage from '../components/LongPage.jsx'
import Photo from '../components/Photo.jsx'
import Reference, { sortReferences } from '../components/Reference.jsx'
import Seo from '../components/Seo.jsx'
import ShareButtons from '../components/ShareButtons.jsx'
import WordCounter from '../components/WordCounter.jsx'
import { author } from '../content/author.js'
import { images } from '../content/images.js'
import { references } from '../content/references.js'
import { requirements, site } from '../content/site.js'
import { articles } from '../lib/content.js'
import NotFound from './NotFound.jsx'

const dev = import.meta.env.DEV

export default function Article() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)
  // key: start fresh when the reader moves to another article
  return article ? <ArticleView key={slug} article={article} /> : <NotFound />
}

function ArticleView({ article }) {
  const [drafts, setDrafts] = useState({})
  const index = articles.indexOf(article)
  const previous = articles[index - 1]
  const next = articles[index + 1]
  const related = articles.filter((a) => a !== article)
  const cited = sortReferences(references.filter((r) => article.references.includes(r.id)))
  const unknown = article.references.filter((id) => !references.some((r) => r.id === id))
  const words = article.sections.reduce((sum, s) => sum + (drafts[s.id] ?? s.words), 0)
  const cover = images[article.cover]

  return (
    <>
      <Seo title={article.title} description={article.description || site.description} />
      <article>
        <header className="wrap pt-10 lg:pt-14">
          <Link to="/articles" className="inline-flex min-h-11 items-center gap-2 font-semibold no-underline hover:underline print:hidden">
            <ArrowLeft aria-hidden="true" size={18} /> Back to Articles
          </Link>
          <p className="mt-6 font-semibold text-teal-dark">{article.category}</p>
          <h1 className="mt-3 max-w-5xl font-serif text-[clamp(2.2rem,1.5rem+2.8vw,4rem)] leading-[1.08] text-navy">{article.title}</h1>
          {(article.subtitle || dev) && (
            <p className={`mt-5 max-w-3xl text-xl ${article.subtitle ? '' : 'text-muted'}`}>{article.subtitle || `[Add a subtitle in ${article.file}]`}</p>
          )}
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-muted">
            {(author.name || dev) && <span>{author.name ? `By ${author.name}` : '[Your name, in author.js]'}</span>}
            {(article.date || dev) && <span>{article.date || '[Publication date]'}</span>}
            <span>{article.readingTime}</span>
          </p>
          <figure className="mt-9">
            <Photo name={article.cover} priority className="aspect-[4/3] rounded-sm sm:aspect-[21/9]" />
            {cover && (
              <figcaption className="mt-3 text-[0.9375rem] text-muted">{cover.alt}. Photo: <a href={cover.link}>{cover.credit}</a></figcaption>
            )}
          </figure>
        </header>

        <LongPage
          file={article.file}
          sections={article.sections}
          onCount={(id, count) => setDrafts((old) => ({ ...old, [id]: count }))}
          aside={dev && (
            <div className="print:hidden">
              <WordCounter words={words} min={requirements.articleWords * 0.95} max={requirements.articleWords * 1.1} label="Article words, target 1,000" />
            </div>
          )}
        >
          <section id="references" className="border-t border-line pt-8">
            <h2>References</h2>
            {cited.length > 0 ? (
              <div className="space-y-4 text-lg">{cited.map((item) => <Reference key={item.id} item={item} />)}</div>
            ) : (
              <p className="text-muted">References will be listed here.</p>
            )}
            {dev && (
              <p className="mt-4 font-sans text-base text-muted print:hidden">
                {unknown.length > 0
                  ? `Not found in references.js: ${unknown.join(', ')}`
                  : `To add one, write its id after "references:" in ${article.file}. References are not counted as article words.`}
              </p>
            )}
          </section>
          <div className="mt-12"><ShareButtons title={article.title} /></div>
        </LongPage>
      </article>

      <nav aria-label="Previous and next article" className="border-y border-line bg-white print:hidden">
        <div className="wrap grid sm:grid-cols-2">
          {previous ? (
            <Link to={`/articles/${previous.slug}`} className="group py-8 pr-6 text-navy no-underline">
              <span className="flex items-center gap-2 text-muted"><ArrowLeft aria-hidden="true" size={18} /> Previous article</span>
              <span className="mt-2 block font-serif text-xl leading-snug group-hover:text-teal-dark">{previous.title}</span>
            </Link>
          ) : <span className="max-sm:hidden" />}
          {next && (
            <Link to={`/articles/${next.slug}`} className="group py-8 text-navy no-underline sm:pl-6 sm:text-right">
              <span className="flex items-center gap-2 text-muted sm:justify-end">Next article <ArrowRight aria-hidden="true" size={18} /></span>
              <span className="mt-2 block font-serif text-xl leading-snug group-hover:text-teal-dark">{next.title}</span>
            </Link>
          )}
        </div>
      </nav>

      <section className="wrap py-16 lg:py-20 print:hidden">
        <h2 className="section-title">Related Articles</h2>
        <div className="mt-8 space-y-14">
          {related.map((a) => <ArticleCard key={a.slug} article={a} wide />)}
        </div>
      </section>
    </>
  )
}
