import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard.jsx'
import EditableText from '../components/EditableText.jsx'
import Photo from '../components/Photo.jsx'
import Seo from '../components/Seo.jsx'
import WordCounter from '../components/WordCounter.jsx'
import { objectives, overview, subtitle, themes } from '../content/homepage.js'
import { requirements, site } from '../content/site.js'
import { articles, introduction } from '../lib/content.js'

export default function Home() {
  const [draftWords, setDraftWords] = useState(null)
  return (
    <>
      <Seo />

      <section className="bg-navy text-white">
        <div className="wrap grid gap-x-16 lg:grid-cols-[1.2fr_1fr]">
          <div className="py-14 lg:py-24">
            <h1 className="font-serif text-[clamp(2.1rem,1.4rem+2.5vw,3.5rem)] leading-[1.1]">{site.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-[#c6d0de]">{subtitle}</p>
            <div className="mt-9 flex flex-wrap gap-3 max-sm:flex-col max-sm:text-center">
              <Link to="/about-the-research" className="button bg-white text-navy hover:bg-[#dfe7ee]">Explore Research</Link>
              <Link to="/articles" className="button border border-[#7488a3] text-white hover:bg-navy-soft">Read Articles</Link>
            </div>
          </div>
          <Photo name="hero" priority className="h-72 sm:h-96 max-lg:mb-10 lg:my-14 lg:h-[calc(100%-7rem)]" />
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-6 py-16 lg:grid-cols-[17rem_minmax(0,46rem)] lg:py-24 xl:gap-x-24">
        <div>
          <h2 className="section-title">Introduction</h2>
          {import.meta.env.DEV && (
            <div className="mt-6 max-w-68">
              <WordCounter words={draftWords ?? introduction.words} min={requirements.introduction.min} max={requirements.introduction.max} label="Introduction, 150 to 250 words" />
            </div>
          )}
        </div>
        <div className="prose-text">
          <EditableText file="homepage-introduction.md" section={introduction} onCount={(_, words) => setDraftWords(words)} />
        </div>
      </section>

      <section className="bg-mist py-16 lg:py-24">
        <div className="wrap">
          <h2 className="section-title">Research Objectives</h2>
          <ul className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
            {objectives.map((objective) => (
              <li key={objective} className="border-t-2 border-teal pt-5 text-xl leading-snug">{objective}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <h2 className="section-title">Featured Articles</h2>
        <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </section>

      <section className="border-y border-line bg-white py-16 lg:py-24">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[17rem_1fr] xl:gap-x-24">
          <div>
            <h2 className="section-title">Research Overview</h2>
            <Link to="/research-methodology" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold">
              Research methodology <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <dl className="divide-y divide-line">
            {overview.map((item) => (
              <div key={item.label} className="grid gap-x-8 gap-y-1 py-6 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr_auto]">
                <dt className="text-lg">{item.label}</dt>
                <dd>
                  <span className="block font-serif text-2xl text-navy">{item.value}</span>
                  <span className="text-muted">{item.detail}</span>
                </dd>
                <dd className="font-medium text-teal-dark">{item.status}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <h2 className="section-title">Key Research Themes</h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-3">
          {themes.map((theme) => (
            <li key={theme.name} className="group relative">
              <div className="overflow-hidden rounded-sm">
                <Photo name={theme.image} decorative className="aspect-[4/3] transition-transform duration-500 motion-safe:group-hover:scale-[1.03]" />
              </div>
              <h3 className="mt-3 font-serif text-xl leading-tight sm:mt-4 sm:text-2xl">
                <Link to={`/articles?theme=${encodeURIComponent(theme.name)}`} className="text-navy no-underline after:absolute after:inset-0 hover:text-teal-dark">
                  {theme.name}
                </Link>
              </h3>
              {theme.description && <p className="mt-2 text-muted">{theme.description}</p>}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
