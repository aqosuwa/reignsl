import { asset } from '../asset.js'
import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/products', 'Products'],
  ['/energy', 'How it works'],
  ['/partner', 'Partner'],
]

const items = ['Powering Lives', 'Empowering Nations', 'Lithium batteries', 'Solar ready', 'Freetown', 'Bo', 'Kenema', 'Makeni', 'Sierra Leone first', 'West Africa next', 'Local warranty']

export default function Header() {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const close = () => setOpen(false)
  // On phones the moving strip slides away after a short scroll (see .compact in styles.css).
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const { pathname } = useLocation()
  const bar = useRef(null)
  const glider = useRef(null)
  const moveTo = useCallback(el => {
    const g = glider.current
    if (!g) return
    bar.current?.querySelectorAll('a').forEach(a => a.classList.toggle('under', a === el))
    if (!el) { g.style.opacity = 0; return }
    g.style.opacity = 1
    g.style.width = el.offsetWidth + 'px'
    g.style.transform = `translateX(${el.offsetLeft}px)`
  }, [])
  const toActive = useCallback(() => moveTo(bar.current?.querySelector('a.active')), [moveTo])
  useLayoutEffect(() => {
    toActive()
    window.addEventListener('resize', toActive)
    return () => window.removeEventListener('resize', toActive)
  }, [pathname, toActive])
  return (
    <header className={`site-header ${compact ? 'compact' : ''}`.trim()}>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map(k => (
            <div className="ticker-set" key={k}>
              {items.map(t => <span key={t}>{t}<i>&#10033;</i></span>)}
            </div>
          ))}
        </div>
      </div>
      <div className="wrap header-inner">
        <Link to="/" className="brand" aria-label="REIGN Energy home" onClick={close}>
          <img src={asset('/assets/reign-mark.jpg')} alt="" width="44" height="40" />
          <span className="brand-name">REIGN<small>Energy</small></span>
        </Link>
        <button className="nav-toggle" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(o => !o)}>
          <span /><span />
        </button>
        <nav id="nav" className={`nav ${open ? 'open' : ''}`}>
          <div className="nav-bar" ref={bar} onMouseLeave={toActive}>
            <span className="glider" ref={glider} aria-hidden="true" />
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} onClick={close} onMouseEnter={e => moveTo(e.currentTarget)} onFocus={e => moveTo(e.currentTarget)} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
            ))}
          </div>
          <Link to="/contact" className="btn btn-small" onClick={close}>Get in touch</Link>
        </nav>
      </div>
    </header>
  )
}
