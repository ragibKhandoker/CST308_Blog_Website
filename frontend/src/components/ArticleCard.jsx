import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'

// wide: photo beside the text, used on the Articles page.
// photo: the shape of the photo.
export default function ArticleCard({ article, wide = false, photo = wide ? 'aspect-[3/2]' : 'aspect-[16/10]', heading: Heading = 'h3' }) {
  return (
    <article className={`group relative ${wide ? 'grid items-center gap-x-12 gap-y-6 md:grid-cols-2' : ''}`}>
      <div className="relative overflow-hidden reveal">
        <Photo name={article.cover} decorative className={`transition-transform duration-500 motion-safe:group-hover:scale-[1.03] ${photo}`} />
      </div>
      <div className={wide ? '' : 'pt-6'}>
        <p className="text-[0.9375rem] text-muted">{article.category}, {article.readingTime.toLowerCase()}</p>
        <Heading className="mt-2 font-serif text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] leading-[1.18]">
          <Link to={`/articles/${article.slug}`} className="text-navy no-underline after:absolute after:inset-0 hover:text-teal-dark">
            {article.title}
          </Link>
        </Heading>
        {article.description && <p className="mt-3 text-lg">{article.description}</p>}
        {!article.description && import.meta.env.DEV && (
          <p className="mt-3 text-muted">[Add a short description in {article.file}]</p>
        )}
        <p aria-hidden="true" className="mt-5 inline-flex items-center gap-2 font-semibold text-teal">
          Read more <ArrowRight size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  )
}
