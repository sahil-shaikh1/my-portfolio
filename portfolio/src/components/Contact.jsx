import { useState } from 'react'
import Reveal from './Reveal'
import { profile } from '../data/portfolio'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs text-signal mb-3 tracking-widest uppercase">06 · Contact</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-4">Let&apos;s build something</h2>
        <p className="text-muted max-w-xl mb-12">
          Have a role, project, or idea in mind? My inbox is open — I usually reply within a day.
        </p>
      </Reveal>

      <div className="grid lg:grid-cols-5 gap-10">
        <Reveal className="lg:col-span-2" delay={80}>
          <div className="space-y-4">
            <ContactRow label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactRow label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, '')}`} />
            <ContactRow label="GitHub" value="iamsahilshaikh007" href={profile.github} external />
            <ContactRow label="LinkedIn" value="sahil-shaikh1" href={profile.linkedin} external />
            <ContactRow label="Location" value={profile.location} />
            <div className="mt-2 flex gap-2">
              {/* <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 font-mono text-xs px-4 py-2.5 rounded-md border border-line text-ink hover:border-mint/50 hover:text-mint transition-all"
              >
                ↗ View résumé
              </a> */}
              <a
                href={profile.resumeUrl}
                download
                className="flex-1 inline-flex items-center justify-center gap-2 font-mono text-xs px-4 py-2.5 rounded-md border border-mint/40 text-mint hover:bg-mint/10 hover:shadow-glow-mint transition-all"
              >
                ↓ Download
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-3" delay={160}>
          <form onSubmit={handleSubmit} className="rounded-lg border border-line bg-panel/60 p-6 sm:p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" />
            </div>
            <div>
              <label className="font-mono text-xs text-muted uppercase tracking-widest block mb-2">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about the opportunity or project..."
                className="w-full bg-panel2 border border-line rounded-md px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-signal outline-none transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-md bg-signal text-void font-semibold text-sm hover:shadow-glow-blue transition-shadow"
            >
              Send message
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, name, value, onChange, placeholder, type = 'text' }) {
  return (
    <div>
      <label className="font-mono text-xs text-muted uppercase tracking-widest block mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required
        placeholder={placeholder}
        className="w-full bg-panel2 border border-line rounded-md px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-signal outline-none transition-colors"
      />
    </div>
  )
}

function ContactRow({ label, value, href, external }) {
  const content = (
    <div className="flex items-center justify-between border-b border-line py-4 group">
      <span className="font-mono text-xs text-muted uppercase tracking-widest">{label}</span>
      <span className="text-ink text-sm group-hover:text-signal transition-colors">{value}</span>
    </div>
  )
  if (!href) return content
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {content}
    </a>
  )
}
