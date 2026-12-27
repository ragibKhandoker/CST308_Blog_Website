import { useEffect } from 'react'
import { site } from '../content/site.js'

const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute('content', value)

// Sets the browser tab title and the description that search engines read.
export default function Seo({ title, description = site.description }) {
  useEffect(() => {
    const full = title ? `${title} | Religion & Society` : 'Religion & Society: social media and religious tolerance in Bangladesh'
    document.title = full
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', full)
    setMeta('meta[property="og:description"]', description)
  }, [title, description])
  return null
}
