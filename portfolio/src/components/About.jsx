import Reveal from './Reveal'
import { profile, education } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs text-signal mb-3 tracking-widest uppercase">01 · About</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-12">
          A little about how I work
        </h2>
      </Reveal>

      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3 space-y-5">
          {profile.bio.map((p, i) => (
            <Reveal key={i} delay={i * 100}>
              <p className="text-muted text-base sm:text-lg leading-relaxed">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={300}>
            <div className="flex flex-wrap gap-2 pt-4">
              {profile.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono text-xs px-3 py-1.5 rounded-md border border-line text-ink bg-panel/50"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-2">
          <Reveal delay={150}>
            <div className="rounded-lg border border-line bg-panel/60 p-6">
              <p className="font-mono text-xs text-muted uppercase tracking-widest mb-5">Education</p>
              <ul className="space-y-5">
                {education.map((e) => (
                  <li key={e.degree} className="relative pl-5 border-l border-line">
                    <span className="absolute -left-[3px] top-1.5 w-1.5 h-1.5 rounded-full bg-signal shadow-glow-blue" />
                    <p className="text-ink text-sm font-semibold">{e.degree}</p>
                    <p className="text-muted text-sm">{e.school}</p>
                    <p className="font-mono text-xs text-muted/70 mt-0.5">{e.period}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
