import { asset } from '../asset.js'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import usePageMeta from '../components/usePageMeta.js'
import { batteries, photo } from '../components/Batteries.jsx'
import { CTA } from '../components/Sections.jsx'

const WORK_PHOTOS = [
  ['/assets/photos/presenter.jpg', 'A presenter explaining an idea to a team'],
  ['/assets/photos/handshake.jpg', 'Two business partners shaking hands'],
  ['/assets/photos/port.jpg', 'A container ship being unloaded at a port'],
  ['/assets/photos/roof-technician.jpg', 'Technician connecting solar panel cables on a rooftop'],
  ['/assets/photos/team-briefing.jpg', 'A supervisor briefing a team of workers'],
]

export default function Home() {
  const [on, setOn] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold) return undefined
    const id = setInterval(() => setOn(i => (i + 1) % WORK_PHOTOS.length), 4200)
    return () => clearInterval(id)
  }, [hold])
  usePageMeta('REIGN Energy | Powering Lives. Empowering Nations.', 'REIGN Energy supplies, installs and supports affordable lithium batteries and solar-ready power systems in Sierra Leone first, West Africa next.')
  return (
    <>
      <section className="hero2">
        <div className="hero2-card">
          <div className="hero4">
            <Reveal as="h1" className="hero4-h1">Powering <em>Lives.</em><br /><em>Empowering</em> Nations</Reveal>
            <Reveal className="hero3-copy hero4-body">
              <p>REIGN Energy is a Sierra Leone power company. We supply, install and look after lithium batteries that keep homes and businesses running when the grid goes off.</p>
              <div className="hero3-actions">
                <Link to="/products" className="btn">See our products</Link>
                <Link to="/contact" className="btn btn-gold">Get in touch</Link>
                <Link to="/about" className="circle-btn" aria-label="About REIGN Energy">&#8599;</Link>
              </div>
              <dl className="hero3-stats">
                <div><dt>3</dt><dd>battery sizes:<br />5, 10 and 16 kWh</dd></div>
                <div><dt>3</dt><dd>ways to charge:<br />grid, solar, generator</dd></div>
                <div><dt>4</dt><dd>cities: Freetown, Bo,<br />Kenema, Makeni</dd></div>
              </dl>
            </Reveal>
            <Reveal className="hero4-visual">
              <img src={asset('/assets/hero-island.svg')} alt="Floating island with solar panels, wind turbines, trees and homes" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="intro">
        <div className="wrap">
          <Reveal className="intro-head">
            <h2>Power that stays on, <em>built for Sierra Leone</em></h2>
            <div>
              <p>REIGN Energy brings together proven lithium technology, trusted partners and local know-how to make reliable power affordable. We begin in Sierra Leone and grow across West Africa, one proven step at a time.</p>
              <Link to="/about" className="textlink">About REIGN Energy &rarr;</Link>
            </div>
          </Reveal>
          <Reveal className="intro-grid">
            <div className="ic ic-dark">
              <span className="ic-tag">Solar ready</span>
              <h3>Lithium power</h3>
              <p>Rechargeable lithium power systems for homes, shops and small businesses, installed and looked after locally.</p>
              <Link to="/energy" className="btn btn-gold btn-small">How it works</Link>
            </div>
            <div className="ic ic-photo">
              <img loading="lazy" src={asset('/assets/photos/rooftops-aerial.jpg')} alt="Rooftops in a residential neighbourhood" />
            </div>
            <div className="ic ic-stat">
              <strong>SL</strong>
              <span>Sierra Leone first</span>
              <p>Freetown first, then Bo, Kenema and Makeni. The rest of West Africa follows once we have proved the model.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="divs">
        <div className="wrap">
          <Reveal className="ab-head"><p className="eyebrow">Our products</p><h2>Batteries for <em>every size of need</em></h2></Reveal>
          <Reveal className="hp-grid">
            {batteries.map(b => (
              <Link to="/products" className="div-card hp" key={b.id}>
                <div className="bt-stage"><img loading="lazy" src={photo(b.id, 0)} alt={`${b.name} battery`} width="900" height="900" /></div>
                <h3>{b.name.replace(' kWh', '\u00a0kWh')}</h3>
                <p>{b.use}</p>
                <span className="div-go">See details &rarr;</span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="svc-list">
        <div className="wrap svc-list-grid">
          <Reveal>
            <h2>How we <em>work</em></h2>
            <ul className="rows">
              {[
                ['Innovation', 'We choose proven technology and adapt it to how people really live and work here.', '/about'],
                ['Strategic partnerships', 'We work with trusted manufacturers, dealers, installers and investors.', '/partner'],
                ['Sourcing and supply', 'Quality-checked products, imported and cleared properly, then distributed through local dealers.', '/about'],
                ['Installation and aftercare', 'Qualified electricians, local warranty, spare parts and repairs.', '/energy'],
                ['Training and local jobs', 'We grow technician skills and create work wherever we operate.', '/partner'],
              ].map(([t, d, to], i) => (
                <li key={t} className={on === i ? 'on' : ''} onMouseEnter={() => { setOn(i); setHold(true) }} onMouseLeave={() => setHold(false)} onFocus={() => { setOn(i); setHold(true) }} onBlur={() => setHold(false)}>
                  <Link to={to}>
                    <span className="row-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="row-t"><b>{t}</b><small>{d}</small></span>
                    <span className="row-a">&#8599;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="svc-list-photo">
            <div className="swap">
              {WORK_PHOTOS.map(([src, alt], i) => (
                <img loading="lazy" key={src} src={asset(src)} alt={on === i ? alt : ''} aria-hidden={on !== i} className={on === i ? 'on' : ''} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="purpose">
        <div className="wrap">
          <Reveal className="purpose-head">
            <h2>REIGN Energy <em>in action</em></h2>
            <Link to="/products" className="textlink">See the range &rarr;</Link>
          </Reveal>
          <Reveal className="purpose-grid">
            {[
              ['For shops', 'Keep the fridge, lights and card machine running through a power cut.', '/assets/photos/shop-owner.jpg', 'A shop owner in his shop', '/products'],
              ['For small businesses', 'Cafes, salons and workshops that cannot afford to stop when the grid does.', '/assets/photos/cafe-owner.jpg', 'A small business owner at work', '/products'],
            ].map(([t, d, img, alt, to]) => (
              <Link to={to} className="pc" key={t}>
                <img loading="lazy" src={asset(img)} alt={alt} />
                <div><b>{t}</b><span>{d}</span></div>
              </Link>
            ))}
            <div className="pc-text">
              <p>Every system is sold with installation and a local warranty, so there is someone to call when something needs fixing.</p>
              <Link to="/contact" className="btn btn-small">Talk to us</Link>
            </div>
            <Link to="/energy" className="pc pc-wide">
              <img loading="lazy" src={asset('/assets/photos/installer-kneeling.jpg')} alt="Installer tightening a solar panel clamp on a rooftop" />
              <div><b>Installed properly</b><span>How we survey, install and hand over a system.</span></div>
            </Link>
          </Reveal>
          <Reveal className="numbers">
            <div><strong>10</strong><span>power station models</span></div>
            <div><strong>3</strong><span>ways to charge: grid, solar, generator</span></div>
            <div><strong>16 kWh</strong><span>largest single battery</span></div>
            <div><strong>4</strong><span>cities: Freetown, Bo, Kenema, Makeni</span></div>
          </Reveal>
        </div>
      </section>

      <section className="faq">
        <div className="wrap faq-grid">
          <Reveal className="faq-photo">
            <img loading="lazy" src={asset('/assets/photos/freetown-hillside.jpg')} alt="Freetown homes on a hillside at dusk" />
          </Reveal>
          <Reveal>
            <h2>Questions <em>people ask</em></h2>
            {[
              ['What does REIGN Energy do?', 'We supply, install and look after rechargeable lithium power systems for homes, shops and small businesses.'],
              ['What size battery do I need?', 'It depends on what you want to run and for how long. We have 5, 10 and 16 kWh batteries. Tell us what you use and we will help you choose.'],
              ['Where do you work?', 'We start in Freetown, then Bo, Kenema and Makeni, with the rest of West Africa to follow.'],
              ['Do I need solar panels?', 'No. The batteries charge from the mains or a generator too. Panels can be added now or later.'],
              ['Can I work with REIGN Energy?', 'Yes. We are looking for dealers, installers, investors and partners. Use the Partner page to tell us how.'],
            ].map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  )
}
