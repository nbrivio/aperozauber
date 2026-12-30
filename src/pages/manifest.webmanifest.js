import { betrieb } from '../inhalt/betrieb.js';
import { pfad } from '../../kern/pfad.js';

// Kleines Web-App-Manifest: Name, Farben und Zeichen, wenn jemand die Seite auf den Startbildschirm legt.
// Keine Offline-Fassung und kein Service Worker, die Seite bleibt eine Website.
export function GET() {
  const manifest = {
    name: betrieb.name,
    short_name: betrieb.kurznamen[0],
    description: 'Von Hand gestaltete Apéroplatten aus Villmergen für private Anlässe und Firmen.',
    lang: 'de-CH',
    start_url: pfad('/'),
    scope: pfad('/'),
    display: 'browser',
    background_color: '#f6f3ec',
    theme_color: '#f6f3ec',
    icons: [
      { src: pfad('/favicon.png'), sizes: '96x96', type: 'image/png' },
      { src: pfad('/favicon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: pfad('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' },
    ],
  };
  return new Response(`${JSON.stringify(manifest, null, 2)}\n`, { headers: { 'Content-Type': 'application/manifest+json' } });
}
