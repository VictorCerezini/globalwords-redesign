// Plateia: the site as seen from the interpreter's booth. Dark auditorium, stage light, film credits.
import { shared } from './content.mjs';
import { esc, each, ps, pic, head, langLinks, icon, form, contactInfo } from './lib.mjs';

export const page = (l, langs) => { const T = l.team, P = l.partners;
  return `${head(l, langs, { fonts: 'family=Gloock&family=Instrument+Sans:wght@400..600', theme: '#120910' })}
<body>
<a class="skip" href="#main">${l.ui.skip}</a>
<header class="top"><a class="logo" href="#top"><img src="../assets/logo-white.svg" alt="Global Words" width="194" height="60"></a>
<nav id="nav">${each(Object.entries(l.nav), ([k, v]) => `<a href="#${k}">${v}</a>`)}<div class="langs" role="group" aria-label="${l.ui.langs}">${langLinks(l, langs)}</div></nav>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav">${l.ui.menu}</button></header>

<main id="main">
<section class="hero" id="top">${pic('plateia-hero', { eager: true, cls: 'bg' })}
<div class="say"><h1>${esc(l.slogan)}</h1><p>${esc(l.intro)}</p>
<div class="cta"><a class="btn" href="#contact">${l.nav.contact}</a><a class="btn ghost" href="${shared.whatsapp[1]}">${icon.wa}WhatsApp</a></div></div>
</section>

<section class="company" id="company"><h2>${l.nav.company}</h2>
<div><p class="big">${esc(l.company[0])}</p><p>${esc(l.company[1])}</p><p class="vow"><span>${esc(l.commitment[0])}</span>${esc(l.commitment[1])}</p></div></section>

<section class="services" id="services"><header><h2>${l.nav.services}</h2><p>${esc(l.tagline)}</p></header>
${each(l.services, s => `<article><div class="shot">${pic('plateia-' + s.id, { at: '(max-width: 900px) 100vw, 46vw' })}</div>
<div class="text"><h3>${esc(s.name)}</h3>${each(s.parts, p => `${p.name ? `<h4>${esc(p.name)}</h4>` : ''}${ps(p.p)}`)}</div></article>`)}
</section>

<section class="team" id="team">
<div class="who"><h2>Márcia de Camargo</h2><div><p>${esc(T.founded)}</p><p>${esc(T.now)}</p><p class="ata"><b>${T.ata[1]}</b>${T.ata[0]}</p></div></div>
<p class="obama">${esc(T.obama)}</p>
<div class="credits"><h3>${T.peopleTitle}</h3><ul>${each(T.people, p => `<li><span>${esc(p.role)}</span><b>${p.name}</b></li>`)}</ul></div>
<div class="summits">${each(T.summits, s => `<div><h4>${s[0]}</h4><p>${s[1]}</p><p>${s[2]}</p></div>`)}</div>
</section>

<section class="clients"><h3>${T.clientsTitle}</h3><p>${each(T.clients, c => `<span>${c}</span> `)}</p></section>

<section class="record"><div><h3>${T.eduTitle}</h3><ul>${each(T.edu, e => `<li><b>${e[0]}</b>${e[1] ? `<span>${e[1]}</span>` : ''}${e[2] ? `<time>${e[2]}</time>` : ''}</li>`)}</ul><p>${esc(T.examiner)}</p></div>
<div><h3>${T.eventsTitle}</h3><ul>${each(T.events, e => `<li><b>${e.name}</b><span>${e.place}</span><time>${e.when}</time></li>`)}</ul></div></section>

<section class="partners" id="partners"><div class="scene">${pic('plateia-close', { cls: 'bg' })}<div><h2>${l.nav.partners}</h2><p class="big">${esc(P.text)}</p></div></div>
<div class="aims"><p>${esc(P.mission)}</p><div><h3>${esc(P.purpose[0])}</h3><p>${esc(P.purpose[1])}</p><p>${esc(P.purpose[2])}</p></div></div>
<div class="groups">${each(P.groups, g => `<div><h3>${g.name}</h3>${g.lead ? `<p>${g.lead}</p>` : ''}<ul>${each(g.items, x => `<li>${x}</li>`)}</ul>${g.note ? `<p>${g.note}</p>` : ''}</div>`)}</div></section>

<section class="faq" id="faq"><h2>${l.nav.faq}</h2><div>${each(l.faq, (q, i) => `<details name="faq"${i ? '' : ' open'}><summary>${esc(q[0])}</summary>${ps(q[1])}</details>`)}</div></section>

<section class="contact" id="contact"><div><h2>${l.nav.contact}</h2>${contactInfo(l)}<a class="btn ghost" href="${shared.whatsapp[1]}">${icon.wa}${l.contact.wa}</a></div>
<div class="desk"><p>${l.contact.lead}</p>${form(l)}</div></section>
</main>
<footer><img src="../assets/logo-white.svg" alt="Global Words" width="194" height="60" loading="lazy"><p>© 2009–2026 Global Words. ${l.rights}</p><p>by Victor Cerezini</p></footer>
<script src="../assets/form.js" defer></script><script src="../assets/menu.js" defer></script>
</body></html>`; };
