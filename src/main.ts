import './style.css';
import * as d from './data';
import { stories } from './stories';

const each = <T>(a: T[], f: (x: T, i: number) => string) => a.map(f).join('');
const li = (a: string[]) => `<ul>${each(a, (x) => `<li>${x}</li>`)}</ul>`;
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];

const tools = [...new Set(d.projects.flatMap((p) => p.tags))];
const y = (i: number, n: number) => ((i + 0.5) * 360) / n;
const seg = (id: string, names: string[]) => `<div class="seg" id="${id}" role="group">${each(names, (n, i) => `<button aria-pressed="${i === 0}">${n}</button>`)}</div>`;
const art: Record<string, string> = {
  halo: '<div class="disc"></div>',
  mail: '<div class="lines"><i></i><i></i><i></i></div>',
  bars: `<div class="eq">${'<i></i>'.repeat(9)}</div>`,
};

$('#app').innerHTML = `
<nav><b>${d.me.name}</b><a href="#work">Work</a><a href="#stories">Case studies</a><a href="#about">About</a><button class="btn quiet" id="theme">Change theme</button></nav>
<header>
  <h1>I design software, then I build it.</h1>
  <p>${d.me.role} in ${d.me.place}. ${d.me.intro.split('. ')[0]}.</p>
  <div class="actions"><a class="btn" href="#work">See my work</a><a class="btn quiet" href="#contact">Get in touch</a></div>
</header>
<dl class="quick">
  <div><dt>Role</dt><dd>${d.me.role}</dd></div>
  <div><dt>Strongest work</dt><dd><a href="#halo">Halo, a Rust desktop player</a></dd></div>
  <div><dt>Main tools</dt><dd>Rust, TypeScript, React</dd></div>
  <div><dt>Looking for</dt><dd><a href="#contact">Full-time or freelance</a></dd></div>
</dl>
<section id="work">
  <div class="block">
    <div class="head"><div><h2>Selected work</h2><p class="muted">Choose a project to read about it.</p></div>${seg('view', ['Gallery', 'List'])}</div>
    <div class="inner">
      <div class="tiles">${each(d.projects, (p, i) => `<button class="tile" aria-pressed="${i === 0}"><span class="art ${p.id}" aria-hidden="true">${art[p.id]}</span><span>${p.name}</span><small>${p.tags[0]}</small></button>`)}</div>
      <div id="detail" aria-live="polite"></div>
      <div class="pager"><button class="btn quiet" id="prev" aria-label="Previous project">←</button><span id="count"></span><button class="btn quiet" id="next" aria-label="Next project">→</button></div>
    </div>
  </div>
  <div class="block">
    <div class="head"><div><h2>What each project is built with</h2><p class="muted">${tools.length} tools across ${d.projects.length} projects.</p></div>${seg('filter', ['All', ...d.projects.map((p) => p.name)])}</div>
    <div class="inner">
      <svg viewBox="0 0 600 360" role="img" aria-label="${d.projects.map((p) => `${p.name}: ${p.tags.join(', ')}`).join('. ')}">
        ${each(d.projects, (p, i) => each(p.tags, (t) => `<path data-p="${i}" d="M130 ${y(i, 3)} C300 ${y(i, 3)} 300 ${y(tools.indexOf(t), tools.length)} 470 ${y(tools.indexOf(t), tools.length)}"/>`))}
        ${each(d.projects, (p, i) => `<g data-p="${i}"><rect x="124" y="${y(i, 3) - 36}" width="6" height="72" rx="3"/><text x="112" y="${y(i, 3) + 5}" text-anchor="end">${p.name}</text></g>`)}
        ${each(tools, (t, i) => `<g data-t="${t}"><rect x="470" y="${y(i, tools.length) - 12}" width="6" height="24" rx="3"/><text x="488" y="${y(i, tools.length) + 5}">${t}</text></g>`)}
      </svg>
      <p class="muted" id="legend"></p>
    </div>
  </div>
  <p class="muted">I also work in Java. See <a href="${d.extra.repo}">RTPE</a>, a self-healing transaction queue.</p>
</section>
<section id="stories">
  <h2>Case studies</h2>
  <p class="muted">About ${Math.ceil(JSON.stringify(stories).split(' ').length / 220)} minutes to read. Jump to whichever interests you.</p>
  <div class="contents">${each(stories, (x) => `<a class="btn quiet" href="#${x.id}">${x.name}</a>`)}</div>
  ${each(stories, (x) => `<div class="story" id="${x.id}"><p class="muted">${x.name}</p><h3>${x.title}</h3>${each(x.parts, ([h, t]) => `<h4>${h}</h4><p>${t}</p>`)}<p class="end"><a href="#contact">Talk to me about ${x.name}</a></p></div>`)}
</section>
<section id="about">
  <h2>About</h2>
  <p class="lead">${d.summary}</p>
  ${each(d.jobs, (j, i) => `<details ${i ? '' : 'open'}><summary><span>${j.title}</span><span class="muted">${j.when}</span></summary><p class="muted">${j.at}</p>${li(j.points)}</details>`)}
  <div class="cols"><div><h3>Education and certificates</h3>${li(d.education)}</div><div><h3>How I work</h3>${li(d.values)}</div></div>
</section>
<footer id="contact">
  <h2>Have something to build?</h2>
  <p class="muted">Open to full-time roles and freelance projects.</p>
  <div class="actions"><button class="btn" id="copy">Copy email address</button><a class="btn quiet" href="mailto:${d.me.email}">Write an email</a><a class="btn quiet" href="${d.me.linkedin}">LinkedIn</a><a class="btn quiet" href="${d.me.github}">GitHub</a></div>
  <p class="muted" role="status" id="status"></p>
</footer>`;

const press = (sel: string, i: number) => $$(sel).forEach((e, n) => e.setAttribute('aria-pressed', String(n === i)));
let current = 0;
function show(i: number) {
  current = (i + d.projects.length) % d.projects.length;
  const p = d.projects[current];
  press('.tile', current);
  $('#count').textContent = `${current + 1} / ${d.projects.length}`;
  $('#detail').innerHTML = `<h3>${p.name}</h3><p>${p.line}</p>${li(p.points)}<p class="muted">${p.tags.join(', ')}</p>
    <div class="actions">${p.cta ? `<a class="btn" href="${p.cta[1]}">${p.cta[0]}</a>` : ''}<a class="btn quiet" href="#${p.id}">Read the case study</a><a class="btn quiet" href="${p.repo}">View code</a></div>`;
}
$$('.tile').forEach((t, i) => (t.onclick = () => show(i)));
$('#prev').onclick = () => show(current - 1);
$('#next').onclick = () => show(current + 1);
$$('#view button').forEach((b, i) => (b.onclick = () => { press('#view button', i); $('.tiles').classList.toggle('list', i === 1); }));

function trace(i: number) {
  press('#filter button', i);
  const p = d.projects[i - 1];
  document.querySelectorAll<SVGElement>('svg [data-p]').forEach((e) => e.classList.toggle('off', !!p && Number(e.dataset.p) !== i - 1));
  document.querySelectorAll<SVGElement>('svg [data-t]').forEach((e) => e.classList.toggle('off', !!p && !p.tags.includes(e.dataset.t!)));
  $('#legend').textContent = p ? `${p.name} uses ${p.tags.join(', ')}.` : 'Choose a project to trace its tools.';
}
$$('#filter button').forEach((b, i) => (b.onclick = () => trace(i)));
show(0);
trace(0);
$('#theme').onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
};
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(d.me.email); $('#status').textContent = 'Email address copied.'; }
  catch { $('#status').textContent = `Copy this address: ${d.me.email}`; }
};

const progress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty('--read', String(max > 0 ? scrollY / max : 0));
};
addEventListener('scroll', progress, { passive: true });
progress();
