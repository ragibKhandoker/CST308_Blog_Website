// One set of values as horizontal bars. It is a real table, so screen readers can read it.
export default function BarChart({ title, unit, source, data }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <figure>
      <table className="w-full border-separate border-spacing-y-2.5">
        <caption className="mb-3 text-left font-serif text-2xl text-navy">
          {title}
          <span className="block font-sans text-base text-muted">{unit}</span>
        </caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label} className="group">
              <th scope="row" className="w-px max-w-40 pr-4 text-left font-medium">{d.label}</th>
              <td>
                <span className="flex items-center gap-3">
                  <span className="h-5 rounded-r bg-teal transition-colors group-hover:bg-teal-dark" style={{ width: `${max > 0 ? (d.value / max) * 82 : 0}%` }} />
                  <span className="tabular-nums">{d.value}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">Source: {source}</figcaption>
    </figure>
  )
}
