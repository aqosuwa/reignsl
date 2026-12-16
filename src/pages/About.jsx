import { Link } from 'react-router-dom'
import { asset } from '../asset.js'
import Reveal from '../components/Reveal.jsx'
import usePageMeta from '../components/usePageMeta.js'
import { Pillars, VisionMission, Roadmap } from '../components/Sections.jsx'

const P = n => asset(`/assets/photos/${n}.jpg`)
const stats = [['3', 'Battery sizes'], ['3', 'Ways to charge'], ['4', 'Cities to start'], ['West Africa', 'Next']]
const why = [
  ['Local first', 'We start in Sierra Leone and build proper local teams, not just imports.'],
  ['Honest advice', 'We tell you what a product will really do before you buy it.'],
  ['Strong partners', 'We work with trusted manufacturers, dealers, installers and investors.'],
  ['Built to last', 'Quality checks, proper installation and local warranty support.'],
]
const gallery = ['shop-owner', 'cafe-owner', 'roof-technician', 'panel-closeup', 'panel-lift', 'installer-kneeling', 'freetown-hillside', 'rooftops-aerial', 'market', 'port', 'team-briefing', 'handshake']
const perks = ['Dealer and installer training', 'Genuine products with local warranty', 'Clear pricing and support', 'Room to grow across West Africa']

export default function About() {
  usePageMeta('About | REIGN Energy', 'About REIGN Energy: reliable, affordable lithium power for homes, shops and businesses, starting in Sierra Leone.')
  return (
    <>
      <section className="ab-intro">
        <div className="wrap ab-intro-grid">
          <Reveal className="ab-collage">
            <img loading="lazy" className="c1" src={P('shop-owner')} alt="Shop owner at his counter" />
            <img loading="lazy" className="c2" src={P('installer-kneeling')} alt="Installer fitting a panel" />
            <img loading="lazy" className="c3" src={P('cafe-owner')} alt="Café owner" />
            <img loading="lazy" className="c4" src={P('rooftops-aerial')} alt="Rooftops in a residential area" />
          </Reveal>
          <Reveal>
            <h1>Powering lives, empowering nations</h1>
            <p>REIGN Energy brings affordable lithium power to homes, shops and small businesses. We are built on innovation, strong partnerships, economic growth and high standards, and we start in Sierra Leone.</p>
            <div className="ab-feats">
              <div><b>Complete service</b><span>We supply, install and look after every system.</span></div>
              <div><b>Backed locally</b><span>Teams, service and support close to the people we serve.</span></div>
            </div>
            <Link to="/products" className="btn">See our products &rarr;</Link>
          </Reveal>
        </div>
      </section>

      <section className="ab-stats">
        <Reveal className="wrap ab-stats-grid">
          {stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
        </Reveal>
      </section>

      <section className="ab-why">
        <div className="wrap">
          <Reveal className="ab-head"><p className="eyebrow">Why choose us</p><h2>How REIGN Energy works with you</h2></Reveal>
          <div className="ab-why-grid">
            {why.map(([t, d], i) => (
              <Reveal className="ab-card" key={t}>
                <span className="ab-ico">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3><p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-chain">
        <div className="wrap">
          <Reveal>
            <div className="ab-head"><p className="eyebrow">Across the chain</p><h2>From the port to your <em>front door</em></h2></div>
            <div className="chain-grid">
              {[
                ['Sourcing and supply', 'Quality-checked products, imported and cleared properly.', '/assets/photos/port.jpg', 'A container ship being unloaded at a port'],
                ['Retail and distribution', 'Sold to households and small businesses through trained local dealers.', '/assets/photos/market.jpg', 'A busy West African market with traders and stalls'],
                ['Installation', 'Qualified electricians fit the inverter and battery system safely.', '/assets/photos/inverter-batteries.jpg', 'A hybrid inverter with four lithium batteries installed on a wall'],
                ['Training and jobs', 'Technician and dealer training that creates local work.', '/assets/photos/team-briefing.jpg', 'A supervisor briefing a team of workers'],
              ].map(([t, d, img, alt]) => (
                <figure className="chain-card" key={t}>
                  <img src={asset(img)} alt={alt} loading="lazy" />
                  <figcaption><b>{t}</b><span>{d}</span></figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Pillars eyebrow="Our commitments" title="What we stand for" />
      <VisionMission />

      <section className="ab-gallery">
        <div className="wrap">
          <Reveal className="ab-head"><p className="eyebrow">In the field</p><h2>REIGN Energy at work in Sierra Leone</h2></Reveal>
          <Reveal className="ab-gal-grid">
            {gallery.map((n, i) => <img key={i} src={P(n)} alt="" loading="lazy" />)}
          </Reveal>
        </div>
      </section>

      <Roadmap />

      <section className="wrap ab-cta-wrap">
        <Reveal className="ab-cta">
          <div>
            <h2>Ready to get started?</h2>
            <p>Tell us what you are looking for and we will point you to the right person.</p>
            <Link to="/contact" className="btn">Contact us</Link>
          </div>
          <img loading="lazy" src={P('panel-lift')} alt="Panel being lifted onto a roof" />
        </Reveal>
      </section>

      <section className="wrap ab-cta-wrap">
        <Reveal className="ab-partner">
          <img loading="lazy" src={P('roof-technician')} alt="Technician on a rooftop" />
          <div>
            <h2>Become a partner</h2>
            <p>Dealers, installers and investors: grow with REIGN Energy as we build from Sierra Leone outward.</p>
            <ul>{perks.map(p => <li key={p}>{p}</li>)}</ul>
            <Link to="/partner" className="btn">Partner with us</Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
