// Horizonte: daylight, glass and rounded panels. Service cards open the full text in a sheet.
import { shared } from './content.mjs';
import { esc, each, ps, pic, more, head, langLinks, icon, form, contactInfo } from './lib.mjs';
const initials = n => { const w = n.split(' '); return w[0][0] + w.at(-1)[0]; };

export const page = (l, langs) => { const T = l.team, P = l.partners;
  return `${head(l, langs, { fonts: 'family=Red+Hat+Display:wght@400..700&family=Red+Hat+Text:wght@400..600', theme: '#ffffff' })}
<body>
<a class="skip" href="#main">${l.ui.skip}</a>
<header class="top"><a class="logo" href="#top"><img src="../assets/logo.svg" alt="Global Words" width="194" height="60"></a>
<nav id="nav">${each(Object.entries(l.nav).filter(([k]) => k !== 'contact'), ([k, v]) => `<a href="#${k}">${v}</a>`)}<div class="langs" role="group" aria-label="${l.ui.langs}">${langLinks(l, langs)}</div><a class="btn" href="#contact">${l.nav.contact}</a></nav>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav">${l.ui.menu}</button></header>

<main id="main">
<section class="hero" id="top"><div class="photo">${pic('horizonte-hero', { eager: true })}</div>
<h1>${esc(l.slogan)}</h1>
<div class="glass"><p>${esc(l.intro)}</p><div class="cta"><a class="btn" href="#contact">${l.nav.contact}</a><a class="btn light" href="${shared.whatsapp[1]}">${icon.wa}WhatsApp</a></div></div>
<div class="live" aria-hidden="true"><i></i><div>${each([l, ...langs.filter(o => o !== l)], (o, i) => `<p lang="${o.lang}"${i ? '' : ' class="on"'}><small>${o.name}</small>${esc(o.commitment[1])}</p>`)}</div></div>
</section>

<section class="company" id="company"><h2>${l.nav.company}</h2><div><p class="big">${esc(l.company[0])}</p><p>${esc(l.company[1])}</p></div>
<p class="vow"><b>${esc(l.commitment[0])}</b>${esc(l.commitment[1])}</p></section>

<section class="services n${l.services.length}" id="services"><header><h2>${l.nav.services}</h2><p>${esc(l.tagline)}</p></header>
<div class="bento">${each(l.services, s => `<button type="button" class="card ${s.id}" data-open="s-${s.id}" aria-haspopup="dialog">${pic('horizonte-' + s.id, { at: '(max-width: 760px) 100vw, 60vw' })}<span class="cap"><strong>${esc(s.name)}</strong>${s.parts.some(p => p.name) ? `<span>${s.parts.filter(p => p.name).map(p => esc(p.name)).join(', ')}</span>` : ''}</span><span class="go"><span>${more[l.code]}</span>${icon.arrow}</span></button>`)}</div>
${each(l.services, s => `<dialog id="s-${s.id}" aria-labelledby="h-${s.id}"><div class="sheet"><div class="pane">${pic('horizonte-' + s.id, { at: '(max-width: 900px) 100vw, 40vw' })}</div><div class="read"><form method="dialog"><button aria-label="${l.ui.close}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M5 5l14 14M19 5 5 19"/></svg></button></form><h3 id="h-${s.id}">${esc(s.name)}</h3>${each(s.parts, p => `${p.name ? `<h4>${esc(p.name)}</h4>` : ''}${ps(p.p)}`)}</div></div></dialog>`)}
</section>

<section class="team" id="team"><div class="panel">
<div class="who"><h2>Márcia de Camargo</h2><div><p>${esc(T.founded)}</p><p>${esc(T.now)}</p></div></div>
<div class="facts"><p class="obama">${esc(T.obama)}</p><p class="ata"><b>${T.ata[1]}</b>${T.ata[0]}</p>${each(T.summits, s => `<div class="summit"><h3>${s[0]}</h3><p>${s[1]}</p><p>${s[2]}</p></div>`)}</div>
<h3 class="sub">${T.peopleTitle}</h3><ul class="people">${each(T.people, p => `<li><i aria-hidden="true">${initials(p.name)}</i><div><b>${p.name}</b><span>${esc(p.role)}</span></div></li>`)}</ul>
</div></section>

<section class="clients"><h3>${T.clientsTitle}</h3><div class="belt"><ul>${each(T.clients, c => `<li>${c}</li>`)}</ul><ul aria-hidden="true">${each(T.clients, c => `<li>${c}</li>`)}</ul></div></section>

<section class="record"><div><h2>${T.eduTitle}</h2><ul>${each(T.edu, e => `<li><b>${e[0]}</b>${e[1] ? `<span>${e[1]}</span>` : ''}${e[2] ? `<time>${e[2]}</time>` : ''}</li>`)}</ul><p>${esc(T.examiner)}</p></div>
<div><h2>${T.eventsTitle}</h2><ul class="line">${each(T.events, e => `<li><time>${e.when}</time><b>${e.name}</b><span>${e.place}</span></li>`)}</ul></div></section>

<section class="partners" id="partners"><div class="photo">${pic('horizonte-partners', { at: '(max-width: 900px) 100vw, 46vw' })}</div>
<div class="words"><h2>${l.nav.partners}</h2><p class="big">${esc(P.text)}</p><p>${esc(P.mission)}</p><h3>${esc(P.purpose[0])}</h3><p>${esc(P.purpose[1])} ${esc(P.purpose[2])}</p></div>
<div class="groups">${each(P.groups, g => `<div><h3>${g.name}</h3>${g.lead ? `<p>${g.lead}</p>` : ''}<ul>${each(g.items, x => `<li>${x}</li>`)}</ul>${g.note ? `<p>${g.note}</p>` : ''}</div>`)}</div></section>

<section class="faq" id="faq"><h2>${l.nav.faq}</h2><div>${each(l.faq, (q, i) => `<details name="faq"${i ? '' : ' open'}><summary>${esc(q[0])}</summary>${ps(q[1])}</details>`)}</div></section>

<section class="contact" id="contact"><div class="photo">${pic("horizonte-visit")}</div><div class="info-side"><h2>${l.nav.contact}</h2>${contactInfo(l)}<a class="btn light" href="${shared.whatsapp[1]}">${icon.wa}${l.contact.wa}</a></div>
<div class="desk"><p>${l.contact.lead}</p>${form(l)}</div></section>
</main>
<footer><img src="../assets/logo.svg" alt="Global Words" width="194" height="60" loading="lazy"><p>© 2009–2026 Global Words. ${l.rights}</p><p>by Victor Cerezini</p></footer>
<script src="../assets/form.js" defer></script><script src="../assets/menu.js" defer></script><script src="main.js" defer></script>
</body></html>`; };
