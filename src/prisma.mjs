// Prisma: small glass objects on an icy ground, with the photos of people from the original website.
// Speech bubbles carry the people, the promise and the questions.
import { shared } from './content.mjs';
import { esc, each, ps, pic, head, langLinks, icon, form, contactInfo } from './lib.mjs';

// What each original photo shows, for people who can't see it.
const seen = {
  pt: { headset: 'Mulher sorridente com fone de ouvido e microfone', company: 'Mulher usando um tablet, com ícones de tecnologia e um globo ao redor', globe: 'Mãos digitando em um laptop, com um globo digital e ícones de comunicação', operator: 'Mulher loira sorrindo, com fone de ouvido e microfone' },
  en: { headset: 'Smiling woman wearing a headset with a microphone', company: 'Woman using a tablet, surrounded by technology icons and a globe', globe: 'Hands typing on a laptop, with a digital globe and communication icons', operator: 'Smiling blonde woman wearing a headset with a microphone' },
  es: { headset: 'Mujer sonriente con auriculares y micrófono', company: 'Mujer usando una tableta, con iconos de tecnología y un globo alrededor', globe: 'Manos escribiendo en un portátil, con un globo digital e iconos de comunicación', operator: 'Mujer rubia sonriente con auriculares y micrófono' },
  it: { headset: 'Donna sorridente con cuffie e microfono', company: 'Donna che usa un tablet, con icone tecnologiche e un globo intorno', globe: 'Mani che scrivono su un portatile, con un globo digitale e icone di comunicazione', operator: 'Donna bionda sorridente con cuffie e microfono' } };
const glass = (id, at = '300px', eager) => pic(`prisma-${id}-cut`, { at, eager, cls: 'glass' });

export const page = (l, langs) => { const T = l.team, P = l.partners, see = seen[l.code];
  return `${head(l, langs, { fonts: 'family=Host+Grotesk:wght@300..700', theme: '#e9f0f6' })}
<body>
<a class="skip" href="#main">${l.ui.skip}</a>
<header class="top"><a class="logo" href="#top"><img src="../assets/logo.svg" alt="Global Words" width="194" height="60"></a>
<nav id="nav">${each(Object.entries(l.nav).filter(([k]) => k !== 'contact'), ([k, v]) => `<a href="#${k}">${v}</a>`)}<div class="langs" role="group" aria-label="${l.ui.langs}">${langLinks(l, langs)}</div><a class="btn" href="#contact">${l.nav.contact}</a></nav>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav">${l.ui.menu}</button></header>

<main id="main">
<section class="hero" id="top">
<div class="say"><h1>${esc(l.slogan)}</h1><p>${esc(l.intro)}</p><div class="cta"><a class="btn" href="#contact">${l.nav.contact}</a><a class="btn clear" href="${shared.whatsapp[1]}">${icon.wa}WhatsApp</a></div></div>
<figure class="face">${pic('site-headset', { eager: true, at: '(max-width: 900px) 90vw, 46vw', alt: see.headset })}${glass('hero', '(max-width: 900px) 40vw, 22vw', true)}</figure></section>

<section class="company" id="company"><div class="words"><h2>${l.nav.company}</h2><p class="big">${esc(l.company[0])}</p><p class="rest">${esc(l.company[1])}</p></div>
${pic('site-company', { at: '(max-width: 900px) 90vw, 46vw', alt: see.company, cls: 'photo' })}
<p class="vow"><span>${esc(l.commitment[0])}</span><b>${esc(l.commitment[1])}</b></p></section>

<section class="services" id="services"><header><div><h2>${l.nav.services}</h2><p class="big">${esc(l.tagline)}</p></div>
<figure class="face">${pic('site-operator', { at: '(max-width: 900px) 90vw, 440px', alt: see.operator })}</figure></header>
<div class="stack">${each(l.services, s => `<article class="${s.id}"><div class="object">${s.id === 'remote' ? pic('site-globe', { at: '(max-width: 900px) 90vw, 38vw', alt: see.globe, cls: 'photo' }) : ''}${glass(s.id)}</div><div class="text"><h3>${esc(s.name)}</h3><div class="parts${s.parts.length > 1 ? ' two' : ''}">${each(s.parts, p => `<div>${p.name ? `<h4>${esc(p.name)}</h4>` : ''}${ps(p.p)}</div>`)}</div></div></article>`)}</div></section>

<section class="team" id="team"><div class="who"><h2>Márcia de Camargo</h2><div><p>${esc(T.founded)}</p><p>${esc(T.now)}</p></div></div>
<div class="facts"><p class="obama">${esc(T.obama)}</p>${each(T.summits, s => `<div><h3>${s[0]}</h3><p>${s[1]}</p><p>${s[2]}</p></div>`)}<div class="ata"><h3>${T.ata[1]}</h3><p>${T.ata[0]}</p></div></div>
<h3 class="sub">${T.peopleTitle}</h3><ul class="people">${each(T.people, p => `<li><b>${p.name}</b> <span>${esc(p.role)}</span></li>`)}</ul>
<h3 class="sub">${T.clientsTitle}</h3><ul class="clients">${each(T.clients, c => `<li>${c}</li>`)}</ul>
<div class="record"><div><h3>${T.eduTitle}</h3><ul>${each(T.edu, e => `<li><b>${e[0]}</b>${e[1] ? `<span>${e[1]}</span>` : ''}${e[2] ? `<time>${e[2]}</time>` : ''}</li>`)}</ul><p>${esc(T.examiner)}</p></div>
<div><h3>${T.eventsTitle}</h3><ul>${each(T.events, e => `<li><b>${e.name}</b><span>${e.place}</span><time>${e.when}</time></li>`)}</ul></div></div></section>

<section class="partners" id="partners"><div class="lead"><h2>${l.nav.partners}</h2><div><p class="big">${esc(P.text)}</p><p>${esc(P.mission)}</p></div></div>
<div class="why"><h3>${esc(P.purpose[0])}</h3><p>${esc(P.purpose[1])} ${esc(P.purpose[2])}</p></div>
${each(P.groups, g => `<div class="group"><h3>${g.name}</h3>${g.lead ? `<p>${g.lead}</p>` : ''}<ul>${each(g.items, x => `<li>${x}</li>`)}</ul>${g.note ? `<p>${g.note}</p>` : ''}</div>`)}</section>

<section class="faq" id="faq"><h2>${l.nav.faq}</h2><dl>${each(l.faq, q => `<div><dt>${esc(q[0])}</dt><dd>${ps(q[1])}</dd></div>`)}</dl></section>

<section class="contact" id="contact"><div class="side"><h2>${l.nav.contact}</h2>${contactInfo(l)}<a class="btn white" href="${shared.whatsapp[1]}">${icon.wa}${l.contact.wa}</a></div>
<div class="desk"><p>${l.contact.lead}</p>${form(l)}</div>
<footer><img src="../assets/logo-white.svg" alt="Global Words" width="194" height="60" loading="lazy"><p>© 2009–2026 Global Words. ${l.rights}</p><p>by Victor Cerezini</p></footer></section>
</main>
<script src="../assets/form.js" defer></script><script src="../assets/menu.js" defer></script><script src="main.js" defer></script>
</body></html>`; };
