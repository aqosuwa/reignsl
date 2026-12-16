import { useState } from 'react'
import { Link } from 'react-router-dom'

// Photo, name and specification, linking to the contact form with the product filled in.
// Pass several photos in `srcs` to let visitors switch between views.
export default function ProductCard({ brand, name, spec, srcs }) {
  const [view, setView] = useState(0)
  const full = `${brand} ${name}`
  const to = `/contact?product=${encodeURIComponent(full)}`
  const photo = <span className="ef-stage"><img src={srcs[view]} alt={full} width="720" height="720" loading="lazy" /></span>
  if (srcs.length === 1) {
    return (
      <Link to={to} className="ef-card">
        {photo}
        <b>{name}</b>
        <span className="ef-spec">{spec}</span>
        <span className="ef-ask">Get a quote &rarr;</span>
      </Link>
    )
  }
  return (
    <article className="ef-card">
      {photo}
      <div className="bt-views ef-views" role="group" aria-label={`${full} photos`}>
        {srcs.map((s, i) => (
          <button type="button" key={s} className={view === i ? 'on' : ''} aria-pressed={view === i} aria-label={`Show photo ${i + 1}`} onClick={() => setView(i)}>
            <img src={s} alt="" width="720" height="720" loading="lazy" />
          </button>
        ))}
      </div>
      <b>{name}</b>
      <span className="ef-spec">{spec}</span>
      <Link to={to} className="ef-ask" aria-label={`Get a quote for the ${full}`}>Get a quote &rarr;</Link>
    </article>
  )
}
