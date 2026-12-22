// Generates the static pages of the three designs, one HTML file per language.
//   node redesign/build.mjs
// Copy lives in src/content.mjs, markup in src/<design>.mjs, look and behaviour in <design>/style.css and main.js.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { langs } from './src/content.mjs';
const here = dirname(fileURLToPath(import.meta.url));
for (const v of ['horizonte', 'plateia', 'prisma']) {
  if (!existsSync(join(here, 'src', v + '.mjs'))) continue;
  const { page } = await import(`./src/${v}.mjs`);
  mkdirSync(join(here, v), { recursive: true });
  for (const l of langs) writeFileSync(join(here, v, l.file), page(l, langs));
  console.log(v, langs.length, 'pages');
}
