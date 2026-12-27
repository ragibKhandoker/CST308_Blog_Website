import { Link } from 'react-router-dom'
import { author } from '../content/author.js'
import { site } from '../content/site.js'
import Brand from './Brand.jsx'
import { navigation } from './navigation.js'

export default function Footer() {
  return (
    <footer className="bg-navy text-[#c6d0de] print:hidden">
      <div className="wrap pt-14 lg:pt-20">
        <p className="max-w-4xl font-serif text-[clamp(1.5rem,1.2rem+1.4vw,2.4rem)] leading-tight text-balance text-white">{site.title}</p>
        <div className="mt-10 border-t border-[#2f4668] lg:mt-14" />
      </div>
      <div className="wrap grid gap-10 pt-10 pb-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <p className="text-white"><Brand /></p>
          <p className="mt-4 max-w-md">{site.courseCode}: {site.courseName}</p>
          <p className="mt-1">{site.university}, {site.term}</p>
          {author.name && <p className="mt-1">By {author.name}</p>}
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:gap-y-2">
            {[...navigation, { to: '/about-the-research#photo-credits', label: 'Photo Credits' }].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-white underline-offset-4 hover:underline max-lg:flex max-lg:min-h-11 max-lg:items-center">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
