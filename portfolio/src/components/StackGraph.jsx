const NODES = [
  { id: 'client', label: 'CLIENT', sub: 'React.js', x: 60, y: 70, color: '#4C8DFF' },
  { id: 'api', label: 'API', sub: 'Node · FastAPI', x: 260, y: 180, color: '#FF3D9A' },
  { id: 'db', label: 'DATA', sub: 'Mongo · MySQL', x: 60, y: 290, color: '#35F2C0' },
  { id: 'auth', label: 'AUTH', sub: 'Firebase', x: 460, y: 90, color: '#4C8DFF' },
  { id: 'deploy', label: 'DEPLOY', sub: 'Render', x: 460, y: 280, color: '#FF3D9A' },
]

const EDGES = [
  ['client', 'api'],
  ['api', 'db'],
  ['api', 'auth'],
  ['api', 'deploy'],
]

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]))

export default function StackGraph() {
  return (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-full"
      role="img"
      aria-label="Diagram of a full-stack architecture: client, API, database, auth, and deployment nodes connected by animated data flow lines"
    >
      <defs>
        <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {EDGES.map(([a, b], i) => {
        const n1 = byId[a]
        const n2 = byId[b]
        return (
          <g key={i}>
            <line
              x1={n1.x}
              y1={n1.y}
              x2={n2.x}
              y2={n2.y}
              stroke="#1C2333"
              strokeWidth="1.5"
            />
            <line
              x1={n1.x}
              y1={n1.y}
              x2={n2.x}
              y2={n2.y}
              stroke={n2.color}
              strokeWidth="1.5"
              strokeDasharray="6 10"
              className="animate-flowline"
              style={{ animationDelay: `${i * 0.4}s` }}
              opacity="0.8"
            />
          </g>
        )
      })}

      {NODES.map((n, i) => (
        <g key={n.id} className="animate-drift" style={{ animationDelay: `${i * 0.6}s`, transformOrigin: `${n.x}px ${n.y}px` }}>
          <circle cx={n.x} cy={n.y} r="26" fill="#0D1119" stroke={n.color} strokeWidth="1.5" filter="url(#softGlow)" />
          <circle cx={n.x} cy={n.y} r="3" fill={n.color} className="animate-pulse2" />
          <text
            x={n.x}
            y={n.y + 42}
            textAnchor="middle"
            fill="#E7EAF2"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="11"
            fontWeight="600"
          >
            {n.label}
          </text>
          <text
            x={n.x}
            y={n.y + 56}
            textAnchor="middle"
            fill="#7C86A1"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9"
          >
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  )
}
