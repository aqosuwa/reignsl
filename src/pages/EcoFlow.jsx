import { useState } from 'react'
import { asset } from '../asset.js'
import { ecoflow, ecoPhoto } from '../ecoflow.js'
import ProductCard from '../components/ProductCard.jsx'
import Reveal from '../components/Reveal.jsx'
import usePageMeta from '../components/usePageMeta.js'
import { CTA } from '../components/Sections.jsx'

export const EcoCard = ({ item: [id, name, spec] }) => <ProductCard brand="EcoFlow" name={name} spec={spec} srcs={[ecoPhoto(id)]} />

export default function EcoFlow() {
  usePageMeta('EcoFlow range | REIGN Energy', 'EcoFlow power stations, solar generators, power banks and home energy products from REIGN Energy in Sierra Leone.')
  const [tab, setTab] = useState(ecoflow[0].id)
  const group = ecoflow.find(g => g.id === tab)
  return (
    <>
      <section className="ef-hero">
        <div className="wrap ef-hero-grid">
          <Reveal>
            <img className="ef-logo" src={asset('/assets/ecoflow/ecoflow-logo.webp')} alt="EcoFlow" width="746" height="80" />
            <h1>Portable power, <em>ready anywhere</em></h1>
            <p>From a power bank in your pocket to backup for the whole house. Choose an EcoFlow product and REIGN Energy will send you a quote.</p>
          </Reveal>
          <Reveal className="ef-hero-photo">
            <img src={ecoPhoto('delta-pro-3')} alt="EcoFlow DELTA Pro 3 power station" width="480" height="480" />
          </Reveal>
        </div>
      </section>

      <section className="ef-range">
        <div className="wrap">
          <div className="ef-tabs" role="group" aria-label="Product type">
            {ecoflow.map(g => (
              <button type="button" key={g.id} className={g.id === tab ? 'on' : ''} aria-pressed={g.id === tab} onClick={() => setTab(g.id)}>{g.label}</button>
            ))}
          </div>
          <div className="ef-group">
            <h2>{group.label}</h2>
            <p>{group.intro}</p>
          </div>
          {group.note && <p className="note ef-note">{group.note}</p>}
          <div className="ef-grid">{group.items.map(i => <EcoCard item={i} key={i[0]} />)}</div>
          <p className="source">Specifications are EcoFlow&rsquo;s published figures. Some photos show US-style sockets. We will confirm availability and the right 230 V version for Sierra Leone with your quote. EcoFlow and its product names are trademarks of EcoFlow.</p>
        </div>
      </section>
      <CTA />
    </>
  )
}
