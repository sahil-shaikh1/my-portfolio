import useTypewriter from '../hooks/useTypewriter'
import StackGraph from './StackGraph'
import { profile } from '../data/portfolio'

const LINES = [
  '$ whoami',
  `> ${profile.name}`,
  '$ role --current',
  `> ${profile.role}`,
  '$ status',
  '> available for opportunities_',
]

export default function Hero() {
  const { output } = useTypewriter(LINES, { speed: 28, lineDelay: 260, startDelay: 400 })

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs text-mint border border-mint/30 bg-mint/5 px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse2" />
            open to full-stack roles
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] mb-6">
            Hi, I&apos;m{' '}
            <span className="text-gradient">{profile.name.split(' ')[0]}</span>
            <br />
            I build the whole stack.
          </h1>

          <p className="text-muted text-base sm:text-lg max-w-lg mb-8 leading-relaxed">
            {profile.tagline} — from responsive React interfaces to the APIs and
            databases that power them.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="px-5 py-3 rounded-md bg-signal text-void font-semibold text-sm hover:shadow-glow-blue transition-shadow"
            >
              View my work
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="px-5 py-3 rounded-md border border-line text-ink font-semibold text-sm hover:border-signal/50 hover:text-signal transition-colors"
            >
              Get in touch
            </a>
            {/* <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-line text-ink font-semibold text-sm hover:border-mint/50 hover:text-mint transition-colors"
            >
              ↗ View Resume
            </a> */}
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-mint/40 text-mint font-semibold text-sm hover:bg-mint/10 hover:shadow-glow-mint transition-all"
            >
              ↓ Download Resume
            </a>
          </div>

          <div className="rounded-lg border border-line bg-panel/60 backdrop-blur-sm font-mono text-xs sm:text-sm overflow-hidden max-w-md">
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line bg-panel2/60">
              <span className="w-2.5 h-2.5 rounded-full bg-plasma/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-mint/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-signal/70" />
              <span className="ml-2 text-muted">bash — intro.sh</span>
            </div>
            <div className="p-4 min-h-[128px]">
              {output.map((line, i) => (
                <div key={i} className={line.startsWith('>') ? 'text-mint' : 'text-ink'}>
                  {line}
                </div>
              ))}
              <span className="inline-block w-2 h-4 bg-signal align-middle animate-blink" />
            </div>
          </div>
        </div>

        <div className="relative h-[380px] lg:h-[440px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <StackGraph />
          </div>
        </div>
      </div>
    </section>
  )
}
