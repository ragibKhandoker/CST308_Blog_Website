import BarChart from '../components/BarChart.jsx'
import LongPage from '../components/LongPage.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Seo from '../components/Seo.jsx'
import { chart, statistics } from '../content/findings-data.js'
import { participants } from '../content/interviews.js'
import { findings } from '../lib/content.js'

// Numbers without a source are never shown.
const numbers = statistics.filter((s) => s.value && s.source)
const showChart = Boolean(chart?.source && chart.data?.length)

export default function Findings() {
  return (
    <>
      <Seo title="Findings & Insights" />
      <PageHeader title="Findings & Insights" image="findings">
        <p>{participants.length > 0 ? 'What the interviews and the reading show.' : 'Findings will be added after the interviews.'}</p>
      </PageHeader>
      {(numbers.length > 0 || showChart) && (
        <section aria-label="Findings in numbers" className="border-b border-line bg-white py-14">
          <div className="wrap space-y-12">
            {numbers.length > 0 && (
              <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {numbers.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <dt className="order-2 mt-1 text-lg">{s.label}</dt>
                    <dd className="order-1 font-serif text-5xl text-navy">{s.value}</dd>
                    <dd className="order-3 mt-1 text-[0.9375rem] text-muted">Source: {s.source}</dd>
                  </div>
                ))}
              </dl>
            )}
            {showChart && <div className="max-w-3xl"><BarChart {...chart} /></div>}
          </div>
        </section>
      )}
      <LongPage file="findings.md" sections={findings} />
    </>
  )
}
