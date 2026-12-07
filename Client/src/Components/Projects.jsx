import React from 'react'
import '../Projects.css'
import liquidBars from '../assets/Screenshot 2026-04-09 225333.png'

const RtpeViz = () => (
  <div className="viz rtpeViz">
    {['Tracking', 'Concurrent', 'Absorbing', 'Resolved'].map((p, i) => (
      <div key={p} className={`phase p${i}`}><i /><span>{p}</span></div>
    ))}
    <code>PAYMENT · window 2.0s</code>
  </div>
)

const TldrViz = () => (
  <div className="viz tldrViz">
    {['w90', 'w60', 'w80', 'w40', 'w70'].map((w, i) => <div key={i} className={`ln ${w}`} />)}
    <span className="cur c1">you</span>
    <span className="cur c2">guest</span>
  </div>
)

const PROJECTS = [
  {
    id: '01', featured: true, accent: '#10b981',
    title: 'Liquid Bars',
    tagline: "A music player that doesn't feel like software.",
    description: 'A full-featured music player built entirely in the browser. It plays local files, streams from YouTube, imports playlists and shows live synced lyrics inside a dark glass UI.',
    highlights: [
      'YouTube streaming via yt-dlp plus local file playback, crossfade and gapless modes',
      'UI accent color derived from album art, with a WebGL iridescence shader background',
      'Karaoke-style synced lyrics from LRCLIB and OS-level media controls',
    ],
    tech: ['React', 'Vite', 'Node.js', 'Express', 'Supabase', 'WebGL'],
    live: 'https://lqdbars.onrender.com/',
    github: 'https://github.com/kaioken-glitch/LQDBars',
    visual: <img src={liquidBars} alt="Liquid Bars full-screen player" />,
  },
  {
    id: '02', accent: '#f97316',
    title: 'RTPE',
    tagline: 'A debouncing, self-healing transaction queue.',
    description: 'Duplicate requests for one transaction are absorbed into a buffer while the first owns a time window. If the owner fails, the next duplicate is re-validated and promoted. A live cockpit shows every window in real time.',
    highlights: [
      'Lock-free per-key state using ConcurrentHashMap.compute, no global lock',
      'Per-type windows: payment, refund and inventory lock',
      'Sentinel lab with Supabase auth, attack test window and leaderboard',
    ],
    tech: ['Java 17', 'React 18', 'Vite', 'REST API', 'Supabase'],
    github: 'https://github.com/kaioken-glitch/RTPE',
    visual: <RtpeViz />,
  },
  {
    id: '03', accent: '#5865f2',
    title: 'TLDR',
    tagline: 'A real-time collaborative workspace on the edge.',
    description: 'A multi-user app built on the DeepSpace SDK and deployed to Cloudflare Workers, with live sync powered by Yjs and in-app previews for PDF, Word, Excel and CSV files.',
    highlights: [
      'Real-time collaboration with Yjs on a serverless Workers backend',
      'File previews for PDF, DOCX, XLSX and CSV, plus CodeMirror editing',
      'Typed end to end with TypeScript, Vitest and Playwright tests',
    ],
    tech: ['TypeScript', 'React 19', 'Cloudflare Workers', 'Yjs', 'Hono'],
    github: 'https://github.com/kaioken-glitch/TLDR',
    visual: <TldrViz />,
  },
]

function Card({ p, i }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <article className={`pCard${p.featured ? ' featured' : ''}`} style={{ '--accent': p.accent, '--d': `${i * 0.12}s` }} onMouseMove={move} data-reveal>
      <div className="pMedia">{p.visual}</div>
      <div className="pBody">
        <div className="pTop">
          <span className="pNum">{p.id}</span>
          {p.live && <span className="pLive">● Live</span>}
        </div>
        <h4 className="pTitle">{p.title}</h4>
        <p className="pTag">{p.tagline}</p>
        <p className="pDesc">{p.description}</p>
        <ul className="pList">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        <div className="technologies">{p.tech.map((t) => <span key={t} className="techTag">{t}</span>)}</div>
        <div className="projectLinks">
          {p.live && <a className="liveLink" href={p.live} target="_blank" rel="noopener noreferrer">View live ↗</a>}
          <a className="githubLink" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <div className="projects" id="work">
      <div className="pillContainer"><h5>SELECTED WORK</h5></div>
      <h3 className="projectsheading">
        Projects I'm <span className="colored">proud of.</span>
      </h3>
      <div className="projectsGrid">
        {PROJECTS.map((p, i) => <Card key={p.id} p={p} i={i} />)}
      </div>
    </div>
  )
}
