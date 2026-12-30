// Liest projekt.mjs der Website, ergänzt Voreinstellungen und prüft die Pflichtangaben.
// Alles im Kern bezieht seine Projektangaben von hier. Im Kern selbst steht kein Projektname.
import { projekt as angaben } from '../projekt.mjs';

const vorgabe = {
  hauptadresse: '',
  testadresse: 'https://vorschau.invalid',
  suchdienste: { google: '', bing: '' },
  tokenVorsatz: 'm',
  // Kurze Marke für den Seitentitel, wenn der volle Name die Titel über 60 Zeichen treibt. Leer heisst: voller Name.
  titelMarke: '',
  sprachen: ['de-CH'],
  // Zeichen für den Browser-Reiter aus public/: [Datei, Grösse, Typ]. Leere Angaben fallen weg.
  symbole: [['/favicon.ico', '32x32', ''], ['/favicon.svg', '', 'image/svg+xml']],
  // Wörter der Marke, die gegen eine Textregel verstossen dürfen, etwa ein Name mit langem Strich.
  erlaubteWoerter: [],
  // Verbotene Schreibweisen: [Muster, Hinweis].
  schreibweisen: [],
  // Arbeitsseiten: gebaut, aber nie in Sitemap und Suche.
  interneSeiten: ['/grundlagen/'],
  // Ohne diese Seiten geht keine Website live.
  pflichtseiten: ['/impressum/', '/datenschutz/'],
  // Seiten für die Messung der Ladezeit. Die schwerste Seite gehört dazu.
  messen: ['/'],
  htmlGrenze: 40_000,
  umzug: { weiterleitungen: {}, vorlaeufig: [], bisherigeAdressen: [] },
  seiten: [],
};

export const projekt = {
  ...vorgabe,
  ...angaben,
  suchdienste: { ...vorgabe.suchdienste, ...angaben.suchdienste },
  umzug: { ...vorgabe.umzug, ...angaben.umzug },
};

const fehler = [];
for (const name of Object.keys(angaben)) if (!(name in vorgabe)) fehler.push(`unbekannte Angabe «${name}»`);
if (projekt.hauptadresse && !/^https:\/\/[^/]+$/.test(projekt.hauptadresse)) fehler.push('hauptadresse: mit https und ohne Schrägstrich am Schluss');
if (!projekt.seiten.some((s) => s.pfad === '/')) fehler.push('seiten: die Startseite «/» fehlt');
for (const s of projekt.seiten) {
  if (!/^\/([^/]+\/)*$/.test(s.pfad)) fehler.push(`seiten: «${s.pfad}» braucht am Anfang und am Schluss einen Schrägstrich`);
  if (!s.name || !s.kurz || !s.quellen?.length) fehler.push(`seiten: «${s.pfad}» braucht name, kurz und quellen`);
}
if (fehler.length) throw new Error(`projekt.mjs:\n  ${fehler.join('\n  ')}`);
