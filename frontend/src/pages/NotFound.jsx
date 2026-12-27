import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <div className="wrap py-24 lg:py-36">
      <Seo title="Page not found" />
      <h1 className="font-serif text-[clamp(2.25rem,1.6rem+2.4vw,3.6rem)] leading-tight text-navy">Page not found</h1>
      <p className="mt-4 max-w-lg text-lg">The link may be old or mistyped. You can go back to the homepage or open the articles.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="button bg-navy text-white hover:bg-navy-soft">Go to homepage</Link>
        <Link to="/articles" className="button border border-[#a9b1b8] text-navy hover:bg-mist">Read Articles</Link>
      </div>
    </div>
  )
}
