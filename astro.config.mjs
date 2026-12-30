import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { seitenbau } from './kern/astro.mjs';

// Empfänger der Anfrage. Ohne diese Angabe öffnet die Anfrage das Mailprogramm.
const anfrageZiel = process.env.SITE_ANFRAGE_ZIEL ?? '';

// Der Schalter für die Bewegung steht als einziges Skript direkt im Kopf der Startseite.
// Seine Prüfsumme wird hier aus der Datei gerechnet, damit die Policy ihn zulässt.
const schalter = createHash('sha256').update(readFileSync('src/skripte/schalter.js')).digest('base64');

export default defineConfig(
  seitenbau({
    csp: {
      'connect-src': ["'self'", anfrageZiel && new URL(anfrageZiel).origin].filter(Boolean).join(' '),
      'form-action': "'self' mailto:",
    },
    skripte: [`sha256-${schalter}`],
  }),
);
