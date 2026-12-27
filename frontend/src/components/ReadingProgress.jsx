import { useEffect, useRef } from 'react'

// A thin line under the menu that shows how much of the article you have read.
export default function ReadingProgress({ target }) {
  const bar = useRef(null)
  useEffect(() => {
    const update = () => {
      const { top, height } = target.current.getBoundingClientRect()
      const read = -top / Math.max(1, height - window.innerHeight)
      bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, read))})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [target])
  return <div ref={bar} style={{ transform: 'scaleX(0)' }} aria-hidden="true" className="fixed inset-x-0 top-18 z-30 h-0.75 origin-left bg-teal print:hidden" />
}
