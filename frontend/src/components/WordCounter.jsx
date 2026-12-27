import { CircleCheck } from 'lucide-react'

// Shows progress between a minimum and a maximum number of words.
export default function WordCounter({ words, min, max, label = 'Word count' }) {
  const met = words >= min && words <= max
  const message = met ? 'Target met' : words < min ? `${(min - words).toLocaleString()} more to go` : `${(words - max).toLocaleString()} over the limit`
  return (
    <div className="font-sans text-[0.9375rem]">
      <p className="flex justify-between gap-4">
        <span className="text-muted">{label}</span>
        <strong className="tabular-nums">{words.toLocaleString()}</strong>
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={label} aria-valuenow={Math.min(words, min)} aria-valuemin={0} aria-valuemax={min}>
        <div className={`h-full rounded-full ${words > max ? 'bg-[#b4532a]' : 'bg-teal'}`} style={{ width: `${Math.min(100, (words / min) * 100)}%` }} />
      </div>
      <p className={`mt-2 flex items-center gap-1.5 ${met ? 'font-semibold text-teal-dark' : words > max ? 'text-[#9a4321]' : 'text-muted'}`}>
        {met && <CircleCheck aria-hidden="true" size={17} />}
        {message}
      </p>
    </div>
  )
}
