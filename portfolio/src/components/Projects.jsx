import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs text-signal mb-3 tracking-widest uppercase">04 · Projects</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-4">Things I&apos;ve built</h2>
        <p className="text-muted max-w-xl mb-12">
          A few projects I&apos;ve shipped and am actively building out. Links go live as each one
          is deployed.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 100} className={projects.length % 2 !== 0 && i === projects.length - 1 ? 'md:col-span-2 md:max-w-[calc(50%-0.75rem)]' : ''}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
