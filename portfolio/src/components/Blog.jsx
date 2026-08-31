import Reveal from './Reveal'
import { blogPosts } from '../data/portfolio'

export default function Blog() {
  return (
    <section id="blog" className="max-w-6xl mx-auto px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs text-signal mb-3 tracking-widest uppercase">05 · Writing</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-12">From the blog</h2>
      </Reveal>

      {blogPosts.length === 0 ? (
        <Reveal delay={100}>
          <div className="rounded-lg border border-dashed border-line bg-panel/30 p-12 text-center">
            <p className="font-mono text-xs text-muted mb-3">$ ls ./posts</p>
            <p className="text-ink font-display text-lg mb-2">Nothing published yet</p>
            <p className="text-muted text-sm max-w-md mx-auto">
              I&apos;m writing up what I learn from building METKickStart and the projects
              above. First post lands soon — check back or connect with me for updates.
            </p>
          </div>
        </Reveal>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <Reveal key={post.title} delay={i * 80}>
              <a href={post.url} className="block rounded-lg border border-line bg-panel/60 p-6 hover:border-signal/40 transition-colors">
                <p className="font-mono text-xs text-muted mb-2">{post.date}</p>
                <h3 className="font-display text-lg font-semibold text-ink mb-2">{post.title}</h3>
                <p className="text-muted text-sm">{post.excerpt}</p>
              </a>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
