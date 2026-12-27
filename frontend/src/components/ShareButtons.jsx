import { Link2, Printer } from 'lucide-react'
import { useState } from 'react'

export default function ShareButtons({ title }) {
  const [message, setMessage] = useState('')
  const url = window.location.origin + window.location.pathname
  const links = [
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`],
    ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`],
    ['Email', `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`],
  ]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setMessage('Link copied')
    } catch {
      setMessage('Copy the link from the address bar')
    }
  }
  const style = 'inline-flex min-h-11 items-center gap-2 rounded border border-line bg-white px-3.5 py-2 text-[0.9375rem] font-medium text-ink no-underline transition-colors hover:border-teal hover:text-teal'
  return (
    <div className="flex flex-wrap items-center gap-2 font-sans print:hidden">
      <span className="mr-1 font-semibold">Share</span>
      {links.map(([name, href]) => (
        <a key={name} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className={style}>{name}</a>
      ))}
      <button type="button" onClick={copy} className={style}><Link2 aria-hidden="true" size={17} /> Copy link</button>
      <button type="button" onClick={() => window.print()} className={style}><Printer aria-hidden="true" size={17} /> Print</button>
      <span role="status" className="text-[0.9375rem] text-muted">{message}</span>
    </div>
  )
}
