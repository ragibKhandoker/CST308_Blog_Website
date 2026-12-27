import { site } from '../content/site.js'

export default function Brand() {
  return <span className="font-serif text-xl max-[359px]:text-[1.0625rem] font-semibold tracking-[0.04em] whitespace-nowrap">{site.brand}</span>
}
