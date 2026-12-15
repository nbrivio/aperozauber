import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import { weiterleitungen } from './src/inhalt/weiterleitungen.js';
import { stand } from './src/inhalt/stand.js';

// Adresse und Unterpfad kommen aus der Umgebung, damit dieselbe Quelle
// auf der Testadresse und später auf www.aperozauber.ch läuft. Die bisherige Seite war unter www
// indexiert, deshalb bleibt www die Hauptadresse (Canonical, Sitemap, strukturierte Daten).
const site = process.env.SITE_ADRESSE ?? 'https://www.aperozauber.ch';
const base = process.env.SITE_PFAD ?? '/';

// Empfänger der Anfrage. Ohne diese Angabe öffnet die Anfrage das Mailprogramm.
const anfrageZiel = process.env.SITE_ANFRAGE_ZIEL ?? '';
const verbinden = ["'self'", anfrageZiel && new URL(anfrageZiel).origin].filter(Boolean).join(' ');

// Der Schalter für die Bewegung steht als einziges Skript direkt im Kopf der Startseite.
// Seine Prüfsumme wird hier aus der Datei gerechnet, damit die Policy ihn zulässt.
const schalter = createHash('sha256').update(readFileSync('src/skripte/schalter.js')).digest('base64');

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: Object.fromEntries(
    Object.entries(weiterleitungen).map(([von, nach]) => [von, `${base.replace(/\/$/, '')}${nach}`]),
  ),
  markdown: { syntaxHighlight: false },
  integrations: [
    sitemap({
      // Interne Arbeitsseiten gehören nicht in die Sitemap.
      filter: (seite) => !seite.includes('/grundlagen/'),
      // Änderungsdatum je Seite, damit Google neue und geänderte Seiten schneller holt.
      serialize: (eintrag) => {
        const pfad = new URL(eintrag.url).pathname.slice(base.replace(/\/$/, '').length);
        const datum = stand(pfad);
        return datum ? { ...eintrag, lastmod: datum } : eintrag;
      },
    }),
    {
      // Bilder in die Sitemap: je Seite die Fotos mit Alt-Text, so wie sie im <img> stehen.
      // Die Bildersuche ist für Essen ein eigener Einstieg, und Google findet so auch Bilder weiter unten auf der Seite.
      name: 'sitemap-bilder',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const ordner = fileURLToPath(dir);
          const karte = `${ordner}sitemap-0.xml`;
          // Die Bildangaben gehören ans Ende jedes Eintrags, nach loc und lastmod.
          const xml = readFileSync(karte, 'utf8').replace(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/g, (treffer, adresse, rest) => {
            const teil = new URL(adresse).pathname.slice(base.replace(/\/$/, '').length).replace(/^\//, '');
            const html = readFileSync(`${ordner}${teil}index.html`, 'utf8');
            const inhalt = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
            const bilder = new Set();
            for (const [tag] of inhalt.matchAll(/<img\b[^>]*>/g)) {
              const quelle = tag.match(/\ssrc="([^"]+)"/)?.[1];
              const alt = tag.match(/\salt="([^"]*)"/)?.[1];
              if (quelle && alt) bilder.add(new URL(quelle, site).href);
            }
            const eintraege = [...bilder].map((bild) => `<image:image><image:loc>${bild}</image:loc></image:image>`).join('');
            return `<url><loc>${adresse}</loc>${rest}${eintraege}</url>`;
          });
          // Der Namensraum für Bilder steht schon im Kopf der Sitemap.
          if (!xml.includes('xmlns:image=')) throw new Error('Sitemap ohne Namensraum für Bilder.');
          writeFileSync(karte, xml);
        },
      },
    },
    {
      // Die bisherige Seite lieferte ihre Sitemap unter /sitemap.xml. Wer sie so eingereicht hat, findet sie weiter dort.
      name: 'sitemap-alter-pfad',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const ordner = fileURLToPath(dir);
          copyFileSync(`${ordner}sitemap-index.xml`, `${ordner}sitemap.xml`);
        },
      },
    },
    {
      // GitHub Pages kann keine 301 senden. Eine sofortige Weiterleitung per Meta-Angabe wertet Google
      // als dauerhafte Weiterleitung, aber nur ohne noindex: sonst steht die alte Adresse als
      // «durch noindex ausgeschlossen» im Bericht, statt ihre Wirkung an das Ziel weiterzugeben.
      name: 'weiterleitungen-ohne-noindex',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const ordner = fileURLToPath(dir);
          for (const von of Object.keys(weiterleitungen)) {
            const datei = `${ordner}${von.replace(/^\//, '')}/index.html`;
            const alt = readFileSync(datei, 'utf8');
            const ziel = alt.match(/content="0;url=([^"]+)"/)[1];
            const kanon = alt.match(/<link rel="canonical" href="([^"]+)">/)[1];
            const html = `<!doctype html><html lang="de-CH"><head><meta charset="utf-8"><title>Weiterleitung</title><meta http-equiv="refresh" content="0;url=${ziel}"><link rel="canonical" href="${kanon}"></head><body><a href="${ziel}">Weiter zu Sibylle’s Apérozauber</a></body></html>\n`;
            writeFileSync(datei, html);
          }
        },
      },
    },
  ],
  security: {
    // GitHub Pages erlaubt keine eigenen Server-Kopfzeilen, deshalb als Meta-Angabe.
    // Skripte und Stile werden beim Bau mit Prüfsummen eingetragen.
    csp: {
      scriptDirective: { hashes: [`sha256-${schalter}`] },
      directives: [
        "default-src 'none'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src ${verbinden}`,
        "manifest-src 'self'",
        "base-uri 'self'",
        "form-action 'self' mailto:",
      ],
    },
  },
});
