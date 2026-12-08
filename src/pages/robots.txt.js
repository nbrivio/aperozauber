import { istLive } from '../inhalt/stufe.js';
import { pfad } from '../inhalt/pfad.js';
import { betrieb } from '../inhalt/betrieb.js';
import { assistenten } from '../inhalt/crawler.js';

// Auf der Testadresse bleibt alles gesperrt, damit sie nicht neben der richtigen Seite in der Suche landet.
// Auf der richtigen Adresse sind Suchmaschinen und Assistenten willkommen, die Assistenten zusätzlich namentlich.
export function GET({ site }) {
  const voll = (ziel) => new URL(pfad(ziel), site).href;
  const regeln = ['Allow: /', `Disallow: ${pfad('/grundlagen/')}`];
  const zeilen = istLive
    ? [
        `# ${betrieb.name}`,
        '# Suchmaschinen und KI-Assistenten sind willkommen.',
        `# Kurzfassung für Sprachmodelle: ${voll('/llms.txt')}`,
        '',
        'User-agent: *',
        ...regeln,
        '',
        ...assistenten.map((name) => `User-agent: ${name}`),
        ...regeln,
        '',
        `Sitemap: ${voll('/sitemap-index.xml')}`,
      ]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(`${zeilen.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
