:root { --ink: #16161d; --paper: #f7f7f4; --gold: #ffd60a; --blue: #2f4a96; }
* { box-sizing: border-box; margin: 0; }
html { scroll-behavior: smooth; }
body { background: var(--paper); color: var(--ink); font: 1rem/1.6 'DM Sans', system-ui, sans-serif; overflow-x: hidden; }
.wrap { max-width: 72rem; margin: auto; padding-inline: 1.25rem; }
h1, h2, h3, nav b, dt { font-family: Syne, system-ui, sans-serif; line-height: 1.1; }
a { color: inherit; } a:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }
.dark { background: radial-gradient(circle at 80% 30%, #2b2a45, var(--ink) 55%); color: #fff; }
.muted { color: #bdbccb; }
nav { display: flex; gap: 1.5rem; align-items: center; padding-block: 1.25rem; }
nav b { color: var(--gold); margin-right: auto; font-size: 1.3rem; }
nav a { text-decoration: none; }
.btn { display: inline-block; background: var(--gold); color: var(--ink); border: 1px solid var(--gold); border-radius: .6rem; padding: .6rem 1.2rem; text-decoration: none; font-weight: 500; transition: translate .2s; }
.btn:hover { translate: 0 -2px; }
.ghost { background: none; color: inherit; border-color: currentColor; }
.actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.5rem; }
header { display: grid; grid-template-columns: 1fr 19rem; gap: 3rem; align-items: center; padding-block: 4rem 6rem; }
h1 { font-size: clamp(3rem, 9vw, 6rem); max-width: 8ch; }
.role { color: var(--gold); font-size: 1.4rem; margin-block: .75rem 1rem; }
header .muted { max-width: 34rem; }
.live::before { content: ''; display: inline-block; width: .6rem; height: .6rem; border-radius: 50%; background: #7ddc5a; margin-right: .5rem; }
aside { display: flex; flex-direction: column; background: #ffffff0d; border: 1px solid #ffffff1f; border-radius: 1.25rem; padding: 1.5rem; }
aside img { width: 6rem; aspect-ratio: 1; border-radius: 50%; border: 3px solid var(--gold); margin-bottom: 1rem; }
dl div { display: flex; justify-content: space-between; align-items: baseline; border-top: 1px solid #ffffff1f; padding-top: .6rem; margin-top: .6rem; }
dt { color: var(--gold); font-size: 1.6rem; }
ul, ol { list-style: none; padding: 0; }
.ticker { background: var(--gold); overflow: hidden; }
.ticker > div { display: flex; width: max-content; animation: slide 30s linear infinite; }
.ticker ul { display: flex; gap: 3rem; padding: .9rem 1.5rem; font-weight: 500; }
@keyframes slide { to { translate: -50%; } }
section { padding-block: 5rem 1rem; }
h2 { font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 2rem; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; }
article { --c: #a99bff; background: var(--ink); color: #fff; border-radius: 1.25rem; overflow: hidden; display: flex; flex-direction: column; }
.halo { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; }
.mail { --c: #ffa25c; } .bars { --c: #38d977; }
.art { min-height: 15rem; display: grid; place-items: center; background: radial-gradient(circle, color-mix(in srgb, var(--c) 30%, transparent), transparent 70%); }
.body { padding: 2rem; }
article h3 { font-size: 2rem; color: var(--c); }
.line { font-size: 1.15rem; margin-block: .4rem 1rem; }
.body > ul { color: #bdbccb; }
.tags ul { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1rem; }
.tags li { border: 1px solid color-mix(in srgb, var(--c) 50%, transparent); color: var(--c); border-radius: 2rem; padding: .1rem .8rem; font-size: .85rem; }
.disc { width: 12rem; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, #000 34%, var(--c) 36%, transparent 40%), repeating-radial-gradient(circle, #08080c 0 3px, #24233a 4px 5px); box-shadow: 0 0 4rem color-mix(in srgb, var(--c) 60%, transparent); }
.mails { display: grid; gap: .75rem; width: min(16rem, 80%); }
.mails span { background: #ffffff12; border-left: 3px solid var(--c); border-radius: .5rem; padding: .6rem 1rem; }
.mails span:nth-child(2) { translate: 1.5rem; }
.eq { display: flex; gap: .4rem; height: 8rem; align-items: flex-end; }
.eq i { width: .6rem; height: 100%; background: var(--c); border-radius: 1rem; transform-origin: bottom; animation: eq 1.2s ease-in-out infinite alternate; }
.eq i:nth-child(3n) { animation-delay: -.5s; } .eq i:nth-child(3n+1) { animation-delay: -.9s; }
@keyframes eq { from { scale: 1 .2; } }
.summary { max-width: 44rem; font-size: 1.15rem; margin-bottom: 3rem; }
.about { display: grid; grid-template-columns: 2fr 1fr; gap: 3rem; padding-bottom: 4rem; }
ol > li { border-left: 3px solid var(--blue); padding: 0 0 2rem 1.5rem; }
ol span { color: var(--blue); font-weight: 500; }
.about > div li { border-bottom: 1px solid #ddd; padding-block: .5rem; }
.about > div h3 { margin-block: 0 .5rem; } .about > div ul { margin-bottom: 2rem; }
footer { background: var(--blue); color: #fff; padding-block: 5rem; }
@media (max-width: 48rem) { header, .grid, .halo, .about { grid-template-columns: 1fr; } nav a:not(.btn) { display: none; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }
