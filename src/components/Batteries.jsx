import { useState } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../asset.js'
import Reveal from './Reveal.jsx'

// Views are the numbered files in public/assets/products/, in this order.
export const batteries = [
  {
    id: '5kwh', name: 'REIGN Energy 5 kWh', kwh: 5,
    use: 'A slim wall-mounted battery with a clean, flat front.',
    features: ['Wall-mounted', 'Charge level lights', 'Side connections'],
    views: ['angled view', 'front view', 'other side, angled', 'control side', 'power terminals'],
  },
  {
    id: '10kwh', name: 'REIGN Energy 10 kWh', kwh: 10,
    use: 'Twice the storage, with a built-in screen and side handles.',
    features: ['Wall-mounted', 'Built-in display', 'Side handles'],
    views: ['angled view', 'front view', 'control side', 'power terminals', 'end view'],
  },
  {
    id: '16kwh', name: 'REIGN Energy 16 kWh', kwh: 16,
    use: 'The largest of the three. It stands on the floor and rolls into place.',
    features: ['Floor-standing on wheels', 'Colour display', 'Side handles'],
    views: ['angled view', 'front view', 'other side, angled', 'control side', 'power terminals'],
  },
]

export const photo = (id, i) => asset(`/assets/products/reign-energy-${id}-${i + 1}.webp`)

function BatteryCard({ b }) {
  const [view, setView] = useState(0)
  const src = i => photo(b.id, i)
  return (
    <Reveal as="article" className="bt">
      <div className="bt-stage">
        <img src={src(view)} alt={`${b.name} battery, ${b.views[view]}`} width="900" height="900" />
      </div>
      <div className="bt-views" role="group" aria-label={`${b.name} photos`}>
        {b.views.map((v, i) => (
          <button type="button" key={v} className={view === i ? 'on' : ''} aria-pressed={view === i} aria-label={`Show ${v}`} onClick={() => setView(i)}>
            <img src={src(i)} alt="" width="900" height="900" loading="lazy" />
          </button>
        ))}
      </div>
      <h3>{b.name.replace(' kWh', '\u00a0kWh')}</h3>
      <p className="bt-use">{b.use}</p>
      <dl className="bt-spec"><dt>Capacity</dt><dd>{b.kwh}<small> kWh</small></dd></dl>
      <ul className="pr-tags">{b.features.map(f => <li key={f}>{f}</li>)}</ul>
      <Link to={`/contact?product=${encodeURIComponent(b.name + ' battery')}`} className="btn">Request a quote</Link>
    </Reveal>
  )
}

export default function Batteries() {
  return (
    <section className="batteries" id="batteries">
      <div className="wrap">
        <Reveal className="bt-head">
          <p className="eyebrow">Battery storage</p>
          <h2>Batteries for homes <em>and businesses</em></h2>
          <p>Three REIGN Energy batteries, from 5 to 16 kWh. Tap the small photos to see each one from every side.</p>
        </Reveal>
        <div className="bt-grid">{batteries.map(b => <BatteryCard b={b} key={b.id} />)}</div>
        <Reveal as="p" className="source">These batteries store power and work with an inverter. Tell us what you want to run and we will help you choose the right size.</Reveal>
      </div>
    </section>
  )
}
