import { asset } from '../asset.js'
import { Link } from 'react-router-dom'
import { ecoflow } from '../ecoflow.js'
import { EcoCard } from './EcoFlow.jsx'
import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import usePageMeta from '../components/usePageMeta.js'
import Batteries from '../components/Batteries.jsx'
import PowerStations from '../components/PowerStations.jsx'
import { PageHero, CTA } from '../components/Sections.jsx'

const ecoPicks = ['river-3', 'delta-3-plus', 'delta-pro-3', 'rapid-25000'].map(id => ecoflow.flatMap(g => g.items).find(i => i[0] === id))

// [capacity in Wh, name, most it can run in W]. Wall and floor batteries depend on the inverter fitted, so they have no limit here.
const sizes = [
  [512, 'P800', 800], [1004, 'E600', 600], [2008, 'E1200', 1200], [2048, 'P3200', 3200],
  [5120, 'SE6000', 6000], [5000, '5 kWh battery'], [10000, '10 kWh battery'], [16000, '16 kWh battery'],
]
const loads = [['Lights + phone', 40], ['TV + router', 120], ['Small fridge', 150], ['Shop essentials', 400]]

function RuntimeCalc() {
  const [wh, setWh] = useState(2048)
  const [load, setLoad] = useState(250)
  const hrs = (wh * 0.85) / load
  const result = hrs >= 48 ? '2+ days' : hrs < 1 ? `${Math.round(hrs * 60)} min` : `${hrs.toFixed(1)} hrs`
  const unit = sizes.find(u => u[0] === wh)
  const tooMuch = unit[2] && load > unit[2]
  const pct = Math.min(100, (hrs / 48) * 100)
  return (
    <Reveal className="calc2">
      <div className="calc2-left">
        <p className="eyebrow gold">Runtime estimator</p>
        <h3>How long will it run?</h3>
        <p>Pick a size and the load you want to power. We will show roughly how long it keeps going.</p>
        <div className="calc2-result" aria-live="polite">
          <span>Approximate runtime</span>
          <strong>{tooMuch ? 'Too much' : result}</strong>
          <div className="calc2-bar"><i style={{ width: tooMuch ? 0 : `${Math.max(3, pct)}%` }} /></div>
          <small>{tooMuch ? `The ${unit[1]} runs up to ${unit[2].toLocaleString('en-US')} W. Choose a bigger unit or a smaller load.` : `${wh.toLocaleString('en-US')} Wh at ${load} W`}</small>
        </div>
      </div>
      <form className="calc2-form" onSubmit={e => e.preventDefault()}>
        <fieldset>
          <legend>Power station or battery</legend>
          <div className="seg">
            {sizes.map(([v, n]) => (
              <button type="button" key={v} className={wh === v ? 'on' : ''} onClick={() => setWh(v)}>
                <b>{n}</b><span>{v.toLocaleString('en-US')} Wh</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Average load <output>{load} W</output></legend>
          <input type="range" min="20" max="1500" step="10" value={load} onChange={e => setLoad(Number(e.target.value))} style={{ '--p': `${((load - 20) / 1480) * 100}%` }} />
          <div className="quick">
            {loads.map(([n, v]) => <button type="button" key={n} className={load === v ? 'on' : ''} onClick={() => setLoad(v)}>{n}<span>{v} W</span></button>)}
          </div>
        </fieldset>
      </form>
      <p className="fine">Estimate = capacity × 0.85 ÷ average load. Indicative only; it does not include battery ageing, idle use or motor start-up surges (fridges, pumps). Kettles, irons, cookers and air conditioners draw too much for the smaller units. Batteries also need an inverter that can handle the load.</p>
    </Reveal>
  )
}

export default function Products() {
  usePageMeta('Products | REIGN Energy', 'REIGN Energy 5, 10 and 16 kWh batteries, portable power stations up to 6,000 W, folding solar panels and the EcoFlow range.')
  return (
    <>
      <PageHero image={asset('/assets/photos/panel-closeup.jpg')} alt="Solar panel being fitted on a roof" eyebrow="Our products" title="Power for" accent="every need" lead="Wall and floor batteries from 5 to 16 kWh, portable power stations from 600 to 6,000 W, folding solar panels and the EcoFlow range." />
      <Batteries />
      <PowerStations />
      <section className="ef-teaser">
        <div className="wrap">
          <Reveal className="ef-teaser-head">
            <div>
              <p className="eyebrow">Also available</p>
              <h2>The <em>EcoFlow</em> range</h2>
              <p>Portable power stations, solar kits, power banks and more.</p>
            </div>
            <Link to="/ecoflow" className="btn">See all EcoFlow products</Link>
          </Reveal>
          <Reveal className="ef-grid">{ecoPicks.map(i => <EcoCard item={i} key={i[0]} />)}</Reveal>
        </div>
      </section>
      <section className="lg">
        <div className="wrap">
          <Reveal className="lg-card">
            <div>
              <p className="eyebrow gold">Why lithium</p>
              <h2>A generator with <em>no fuel</em></h2>
              <p>A power station is a battery and inverter in one unit. It keeps your lights, fridge and router running when the grid goes off. It stores power instead of burning fuel, so it is quiet and produces no exhaust fumes.</p>
            </div>
            <ul>
              <li><b>No fuel</b><span>No petrol to buy, carry or store.</span></li>
              <li><b>Silent and clean</b><span>No engine noise or exhaust fumes.</span></li>
              <li><b>Charge three ways</b><span>Grid, solar panels, or a petrol generator as backup.</span></li>
              <li><b>A size for every need</b><span>From 600 W to 6,000 W, sized to what you run.</span></li>
            </ul>
            <small>A power station stores electricity and does not make it. It must be recharged from the grid, solar or a backup generator.</small>
          </Reveal>
        </div>
      </section>

      <section className="range calc-sec">
        <div className="wrap">
          <RuntimeCalc />
        </div>
      </section>
      <CTA />
    </>
  )
}
