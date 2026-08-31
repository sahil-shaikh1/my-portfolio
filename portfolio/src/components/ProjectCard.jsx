import { useRef } from 'react'

export default function ProjectCard({ project }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateX = ((y - rect.height / 2) / rect.height) * -6
    const rotateY = ((x - rect.width / 2) / rect.width) * 6
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)'
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="card-glow relative rounded-xl border border-line bg-panel/60 p-7 transition-transform duration-200 ease-out will-change-transform"
      style={{
        backgroundImage:
          'radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(76,141,255,0.08), transparent 60%)',
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
          <p className="text-signal text-sm">{project.subtitle}</p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-mint/40 text-mint bg-mint/5 whitespace-nowrap">
          {project.status}
        </span>
      </div>

      <p className="text-muted text-sm leading-relaxed mb-6">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.stack.map((s) => (
          <span key={s} className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-panel2 text-muted border border-line">
            {s}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 font-mono text-xs">
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer" className="text-ink hover:text-signal transition-colors">
            View code →
          </a>
        ) : (
          <span className="text-muted/50 cursor-not-allowed">code: coming soon</span>
        )}
        {project.live ? (
          <a href={project.live} target="_blank" rel="noreferrer" className="text-ink hover:text-plasma transition-colors">
            Live demo →
          </a>
        ) : (
          <span className="text-muted/50 cursor-not-allowed">demo: coming soon</span>
        )}
      </div>
    </div>
  )
}
