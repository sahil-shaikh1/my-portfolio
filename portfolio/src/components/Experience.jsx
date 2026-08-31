import Reveal from './Reveal'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs text-signal mb-3 tracking-widest uppercase">03 · Experience</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-12">Where I&apos;ve worked</h2>
      </Reveal>

      <div className="relative pl-8 sm:pl-10">
        <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-signal via-line to-transparent" />

        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 100}>
            <div className="relative pb-14 last:pb-0">
              <span className="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full bg-void border-2 border-signal shadow-glow-blue" />

              <div className="rounded-lg border border-line bg-panel/60 p-6 hover:border-signal/30 transition-colors">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h3 className="font-display text-lg font-semibold text-ink">{job.role}</h3>
                  <span className="font-mono text-xs text-mint">{job.period}</span>
                </div>
                <p className="text-signal text-sm font-medium mb-4">{job.company}</p>
                <ul className="space-y-2">
                  {job.points.map((pt, idx) => (
                    <li key={idx} className="text-muted text-sm leading-relaxed flex gap-2">
                      <span className="text-signal mt-1.5">▹</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
