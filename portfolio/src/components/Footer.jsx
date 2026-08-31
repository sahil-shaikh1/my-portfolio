import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5 font-mono text-xs">
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-muted hover:text-signal transition-colors">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-signal transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="text-muted hover:text-signal transition-colors">
            Email
          </a>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-mint transition-colors">
            Resume
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-muted hover:text-signal transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
