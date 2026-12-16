import { asset } from '../asset.js'
import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import usePageMeta from '../components/usePageMeta.js'
import { sendForm } from '../sendForm.js'
import SpamTrap from '../components/SpamTrap.jsx'
import Social from '../components/Social.jsx'

const roles = ['Customer', 'Dealer or installer', 'Investor or partner', 'Other']

export default function Contact() {
  usePageMeta('Contact | REIGN Energy', 'Get in touch with REIGN Energy.')
  const [params] = useSearchParams()
  const initial = roles.includes(params.get('role')) ? params.get('role') : roles[0]
  const product = (params.get('product') || '').slice(0, 80)
  const [form, setForm] = useState({ name: '', email: '', role: initial, message: product ? `I would like a quote for the ${product}.` : '' })
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)
  const busy = useRef(false) // stops a fast double-click sending twice
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    if (busy.current) return
    const trap = e.currentTarget.elements._gotcha?.value || ''
    if (!form.name || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message) {
      setMsg('Please fill in your name, a valid email and a message.')
      return
    }
    const subject = `REIGN Energy enquiry: ${form.role}`
    const body = `${form.message}\n\n${form.name}\n${form.email}`
    setMsg('Sending...')
    busy.current = true
    setSending(true)
    try {
      const r = await sendForm(subject, { name: form.name, email: form.email, role: form.role, message: form.message }, body, trap)
      if (r === 'sent') setForm(f => ({ ...f, message: '' }))
      setMsg(r === 'sent' ? 'Thank you, your message has been sent. We will reply by email.' : 'Opening your email app. Thank you for reaching out.')
    } catch {
      setMsg('Sorry, that did not send. Please email info@reignsl.com directly.')
    } finally {
      busy.current = false
      setSending(false)
    }
  }

  return (
    <section className="apply contact2">
      <Reveal className="wrap apply-card">
        <div className="apply-info">
          <img className="apply-photo" src={asset('/assets/photos/meeting.jpg')} alt="People in a discussion" loading="lazy" />
          <p className="eyebrow gold">Contact</p>
          <h1>Let&rsquo;s talk</h1>
          <p>Questions about the range, want to become a dealer or installer, or interested in investing? Send us a message and tell us which fits. We will reply by email.</p>
          <ul>
            <li>Replies by email, usually within a few working days</li>
            <li>Customers, dealers, installers and investors welcome</li>
          </ul>
          <p className="apply-line"><a href="mailto:info@reignsl.com">info@reignsl.com</a><br /><span>Starting in Freetown, Sierra Leone</span></p>
          <Social className="on-light" />
        </div>
        <form className="apply-form" onSubmit={submit} noValidate>
          <SpamTrap />
          <div className="role-seg role-seg4" role="group" aria-label="I am a">
            {roles.map(r => <button type="button" key={r} className={form.role === r ? 'on' : ''} onClick={() => setForm(f => ({ ...f, role: r }))}>{r}</button>)}
          </div>
          <div className="af-row">
            <label>Full name<input type="text" value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" maxLength="100" /></label>
            <label>Email<input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" maxLength="150" /></label>
          </div>
          <label>Message<textarea rows="5" value={form.message} onChange={set('message')} placeholder="How can we help?" maxLength="3000" /></label>
          <button type="submit" className="btn" disabled={sending}>Send message</button>
          <p className="form-msg" role="status">{msg}</p>
        </form>
      </Reveal>
    </section>
  )
}
