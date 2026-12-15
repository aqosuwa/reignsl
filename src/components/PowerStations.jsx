import { asset } from '../asset.js'
import Reveal from './Reveal.jsx'
import ProductCard from './ProductCard.jsx'

// [photo id, name, specification]. Figures are for the 220 to 240 V, 50 Hz versions.
const stations = [
  ['e600', 'E600', '1,004 Wh, 600 W'],
  ['p800', 'P800', '512 Wh, 800 W'],
  ['e1200', 'E1200', '2,008 Wh, 1,200 W'],
  ['p1800', 'P1800', '1,024 Wh, 1,800 W'],
  ['p2400', 'P2400', '2,048 Wh, 2,400 W, on wheels'],
  ['s2000', 'S2400', '1,920 Wh, 2,400 W'],
  ['p3200', 'P3200', '2,048 Wh, 3,200 W, on wheels'],
  ['s3000', 'S3200', '2,048 Wh, 3,200 W, expands to 8.2 kWh'],
  ['se6w', 'SE6000 White', '5.1 kWh, 6,000 W, expands to 10.2 kWh'],
  ['se6b', 'SE6000 Black', '5.1 kWh, 6,000 W, expands to 20.5 kWh'],
]
const extras = [
  ['p2000', 'P2000 Expansion Battery', '2,048 Wh, for the S3200'],
  ['b2560', 'B2560 Expansion Battery', '2,560 Wh, for the SE6000 White'],
  ['b5000', 'B5000 Expansion Battery', '5,120 Wh, for the SE6000 Black'],
  ['solar-open', 'Folding Solar Panel', '100 W, 200 W or 400 W'],
]
const card = ([id, name, spec]) => <ProductCard key={id} brand="REIGN Energy" name={name} spec={spec} src={asset(`/assets/products/ps-${id}.webp`)} />

export default function PowerStations() {
  return (
    <section className="ps" id="power-stations">
      <div className="wrap">
        <Reveal className="bt-head">
          <p className="eyebrow">Portable power</p>
          <h2>Power stations <em>from 600 to 6,000 W</em></h2>
          <p>A battery and inverter in one unit. Plug in what you need and charge from the mains or from solar panels.</p>
        </Reveal>
        <Reveal className="ef-grid">{stations.map(card)}</Reveal>
        <h3 className="ps-sub">Extra batteries and solar panels</h3>
        <Reveal className="ef-grid">{extras.map(card)}</Reveal>
        <p className="source">Sockets may look different from the photos. We supply the 220 to 240 V, 50 Hz versions and will confirm the socket type with your quote.</p>
      </div>
    </section>
  )
}
