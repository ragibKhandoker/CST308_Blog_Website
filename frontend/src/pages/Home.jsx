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

const facts = [
  ['University', site.university],
  ['Course', site.courseCode],
  ['Course instructor', site.instructor],
  ['Term', site.term],
]

// The two tall photos stand side by side on the right on large screens.
const tallThemes = themes.filter((theme) => theme.tall)
const tallPlace = ['lg:col-start-3', 'lg:col-start-4']

export default function Home() {
  const [draftWords, setDraftWords] = useState(null)
  return (
    <>
      <Seo />

      <section className="relative bg-navy text-white">
        <div className="wrap flex items-center lg:min-h-[clamp(36rem,calc(100dvh-9.5rem),50rem)]">
          <div className="py-14 lg:w-[54%] lg:py-16 lg:pr-14">
            <h1 className="font-serif text-[clamp(2.2rem,1.4rem+2.35vw,3.65rem)] leading-[1.07]">{site.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-[#c6d0de]">{subtitle}</p>
            <div className="mt-9 flex flex-wrap gap-3 max-sm:flex-col max-sm:text-center">
              <Link to="/about-the-research" className="button bg-white text-navy hover:bg-[#dfe7ee]">Explore Research</Link>
              <Link to="/articles" className="button border border-[#7488a3] text-white hover:bg-navy-soft">Read Articles</Link>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden h-80 sm:h-112 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[44%]">
          <Photo name="hero" priority className="h-full" />
        </div>
      </section>

      <section aria-label="Course details" className="border-b border-line bg-white">
        <dl className="wrap grid grid-cols-2 gap-x-8 gap-y-5 py-7 lg:grid-cols-4">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="text-[0.9375rem] text-muted">{term}</dt>
              <dd className="font-semibold text-navy">{value}</dd>
            </div>
          ))}
        </dl>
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
        <div className="prose-text lead">
          <EditableText file="homepage-introduction.md" section={introduction} onCount={(_, words) => setDraftWords(words)} />
        </div>
      </section>

      <section className="bg-mist py-16 lg:py-24">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[17rem_1fr] xl:gap-x-24">
          <h2 className="section-title">Research Objectives</h2>
          <ul className="grid gap-x-12 gap-y-9 md:grid-cols-2">
            {objectives.map((objective) => (
              <li key={objective} className="border-t-2 border-teal pt-5 font-serif text-[1.375rem] leading-snug text-navy">{objective}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-16 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8">
          <h2 className="section-title">Featured Articles</h2>
          <Link to="/articles" className="inline-flex min-h-11 items-center gap-2 font-semibold">
            All articles <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
        <div className="mt-8 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr]">
          {articles.map((article) => <ArticleCard key={article.slug} article={article} photo="aspect-[16/10] lg:aspect-auto lg:h-112" />)}
        </div>
      </section>

      <section className="border-y border-line bg-white py-16 lg:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8">
            <h2 className="section-title">Research Overview</h2>
            <Link to="/research-methodology" className="inline-flex min-h-11 items-center gap-2 font-semibold">
              Research methodology <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <dl className="mt-10 grid divide-line max-md:divide-y md:grid-cols-3 md:divide-x">
            {overview.map((item) => (
              <div key={item.label} className="max-md:py-7 max-md:first:pt-0 max-md:last:pb-0 md:px-8 md:first:pl-0 lg:px-12">
                <dt className="font-medium">{item.label}</dt>
                <dd className="mt-3 font-serif text-[clamp(1.9rem,1.4rem+1.5vw,2.75rem)] leading-none text-navy">{item.value}</dd>
                <dd className="mt-4 text-muted">{item.detail}</dd>
                <dd className="mt-1 font-semibold text-teal-dark">{item.status}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-16 lg:py-28">
        <h2 className="section-title">Key Research Themes</h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[17rem] lg:grid-cols-4">
          {themes.map((theme) => (
            <li
              key={theme.name}
              className={`group relative overflow-hidden reveal isolate bg-navy max-lg:aspect-[4/5] sm:max-lg:aspect-[4/3] ${theme.tall ? `lg:row-span-2 lg:row-start-1 ${tallPlace[tallThemes.indexOf(theme)] ?? ''}` : ''}`}
            >
              <Photo name={theme.image} decorative className="absolute inset-0 h-full transition-transform duration-700 motion-safe:group-hover:scale-[1.04]" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy via-navy/75 to-transparent px-4 pt-20 pb-4 sm:px-7 sm:pb-7">
                <h3 className="font-serif text-[1.2rem] leading-tight sm:text-[1.6rem]">
                  <Link to={`/articles?theme=${encodeURIComponent(theme.name)}`} className="text-white no-underline after:absolute after:inset-0 after:z-10">
                    {theme.name}
                  </Link>
                </h3>
                {theme.description && <p className="mt-2 text-[0.9375rem] text-[#dfe6ee] max-sm:hidden">{theme.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
