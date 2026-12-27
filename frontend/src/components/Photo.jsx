import { images } from '../content/images.js'

// decorative: nearby text already says what the photo shows, so screen readers skip it.
export default function Photo({ name, className = '', decorative = false, priority = false }) {
  const image = images[name]
  return (
    <img
      src={`/images/${name}.jpg`}
      alt={decorative ? '' : image?.alt ?? ''}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`w-full object-cover ${className}`}
    />
  )
}
