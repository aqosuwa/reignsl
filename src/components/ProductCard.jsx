import { Link } from 'react-router-dom'

// Photo, name and specification, linking to the contact form with the product filled in.
export default function ProductCard({ brand, name, spec, src }) {
  const full = `${brand} ${name}`
  return (
    <Link to={`/contact?product=${encodeURIComponent(full)}`} className="ef-card">
      <span className="ef-stage"><img src={src} alt={full} width="640" height="640" loading="lazy" /></span>
      <b>{name}</b>
      <span className="ef-spec">{spec}</span>
      <span className="ef-ask">Get a quote &rarr;</span>
    </Link>
  )
}
