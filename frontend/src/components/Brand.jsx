import { site } from '../content/site.js'

export default function Brand() {
  return <span className="font-serif text-xl font-semibold tracking-[0.04em] whitespace-nowrap">{site.brand}</span>
}
