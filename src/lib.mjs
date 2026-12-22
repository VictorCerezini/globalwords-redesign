import { readFileSync } from 'node:fs';
import { shared } from './content.mjs';
const sizes = JSON.parse(readFileSync(new URL('../assets/img/sizes.json', import.meta.url), 'utf8'));
// A picture made with prepare-images.py. Decorative unless alt is given: the text beside it says the same.
export const pic = (name, { at = '100vw', alt = '', cls = '', eager } = {}) => { const i = sizes[name]; if (!i) return `<div class="nopic ${cls}"></div>`;
  return `<img class="${cls}" src="../assets/img/${name}-${i.widths.at(-1)}.webp" srcset="${i.widths.map(w => `../assets/img/${name}-${w}.webp ${w}w`).join(', ')}" sizes="${at}" width="${i.w}" height="${i.h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`; };
export const more = { pt: 'Saiba mais', en: 'Learn more', es: 'Saber más', it: 'Scopri di più' };
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const each = (a, f) => a.map(f).join('');
export const ps = a => each(a, p => `<p>${esc(p)}</p>`);
export const head = (l, langs, { fonts, theme, title }) => `<!doctype html>
<html lang="${l.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">${/* preview for the client: remove this line when a version goes live */ ''}
<meta name="robots" content="noindex">
<title>Global Words | ${esc(l.tagline)}</title>
<meta name="description" content="${esc(l.desc)}">
<meta name="theme-color" content="${theme}">
<link rel="icon" href="../assets/mark.svg" type="image/svg+xml">
${each(langs, o => `<link rel="alternate" hreflang="${o.lang}" href="${o.file}">\n`)}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fonts}&display=swap">
<link rel="stylesheet" href="style.css">
</head>`;
export const langLinks = (l, langs, long) => each(langs, o => `<a href="${o.file}" lang="${o.lang}" hreflang="${o.lang}" aria-label="${o.name}"${o === l ? ' aria-current="true"' : ''}>${long ? o.name : o.code.toUpperCase()}</a>`);
export const icon = {
  wa: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.600-6.100c-.3-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.900 2.900 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700.1.2 1.900 2.900 4.500 4 1.700.7 2.300.8 3.100.6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.2-.3-.2-.600-.300Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M4 12h15M13 5.500 19.500 12 13 18.500"/></svg>',
};
export const form = l => { const f = l.contact.f; return `<form class="form" data-mail="${shared.email}">
<label for="f-name">${f.name}<input id="f-name" name="name" autocomplete="organization" required></label>
<label for="f-email">${f.email}<input id="f-email" name="email" type="email" autocomplete="email" required></label>
<label for="f-city">${f.city}<input id="f-city" name="city" autocomplete="address-level2"></label>
<label for="f-phone">${f.phone}<input id="f-phone" name="phone" type="tel" autocomplete="tel"></label>
<label for="f-msg" class="wide">${f.msg}<textarea id="f-msg" name="msg" rows="5" required></textarea></label>
<div class="wide actions"><button type="submit">${l.contact.send}</button></div>
<p class="wide sent" role="status" hidden>${l.contact.opened} <a href="mailto:${shared.email}">${shared.email}</a>.</p>
</form>`; };
export const contactInfo = l => `<dl class="info">
<div><dt>${l.contact.phones}</dt>${each(shared.phones, p => `<dd><a href="tel:${p[1]}">${p[0]}</a></dd>`)}</div>
<div><dt>WhatsApp</dt><dd><a href="${shared.whatsapp[1]}">${shared.whatsapp[0]}</a></dd></div>
<div><dt>E-mail</dt><dd><a href="mailto:${shared.email}">${shared.email}</a></dd></div>
<div><dt>${l.contact.address}</dt>${each(shared.address, a => `<dd>${a}</dd>`)}</div>
</dl>`;
