import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AssignmentCheck from './AssignmentCheck.jsx'
import BackToTop from './BackToTop.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import SnakeCursor from './SnakeCursor.jsx'

export default function Layout() {
  const { pathname, hash } = useLocation()

  // Start each page at the top, or at the section named in the link.
  useEffect(() => {
    const section = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (section) section.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="absolute -left-[999px] z-40 bg-white px-4 py-2 focus:top-3 focus:left-3">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <SnakeCursor />
      {import.meta.env.DEV && <AssignmentCheck />}
    </div>
  )
}
