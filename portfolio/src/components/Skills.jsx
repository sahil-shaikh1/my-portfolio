import Reveal from './Reveal'
import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs text-signal mb-3 tracking-widest uppercase">02 · Skills</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-12">
          Tools I reach for
        </h2>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 80}>
            <div className="h-full rounded-lg border border-line bg-panel/60 p-6 hover:border-signal/40 transition-colors">
              <p className="font-mono text-xs text-mint uppercase tracking-widest mb-4">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm px-3 py-1.5 rounded-md bg-panel2 text-ink border border-line hover:border-signal/60 hover:text-signal hover:shadow-glow-blue transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
