// Die eine Stelle für alles, was diese Website von einer anderen unterscheidet.
// Bau, Sitemap und alle Prüfungen lesen hier. Alle möglichen Angaben mit ihren Voreinstellungen stehen in kern/projekt.mjs.
import { readFileSync, readdirSync } from 'node:fs';

// Kreationen und Themenseiten entstehen aus je einer Datei. Eine neue Datei ergibt eine neue Seite, ohne Eintrag hier.
const ausOrdner = (ordner, bereich, name, kurz, weitere) =>
  readdirSync(`inhalt/${ordner}`).filter((datei) => datei.endsWith('.md')).sort().map((datei) => {
    const text = readFileSync(`inhalt/${ordner}/${datei}`, 'utf8');
    const angabe = (feld) => text.match(new RegExp(`^${feld}: *"?(.+?)"? *$`, 'm'))?.[1];
    return { pfad: `/${bereich}/${datei.replace(/\.md$/, '')}/`, name: angabe(name), kurz: angabe(kurz) ?? angabe(name), quellen: [`inhalt/${ordner}/${datei}`, `src/pages/${bereich}/[id].astro`, ...weitere] };
  });

export const projekt = {
  // Die bisherige Seite war unter www indexiert, deshalb bleibt www die Hauptadresse.
  hauptadresse: 'https://www.aperozauber.ch',
  testadresse: 'https://nbrivio.github.io',

  // Vorsatz der Farbtoken in src/stile/tokens.css (--az-paper).
  tokenVorsatz: 'az',

  symbole: [['/favicon.ico', '48x48', ''], ['/favicon.png', '96x96', 'image/png'], ['/favicon-192.png', '192x192', 'image/png']],

  schreibweisen: [['Apero(?!zauber)', '«Apéro» ohne Akzent']],

  // Der Datenschutz steht zusammen mit AGB und Hygiene unter /impressum/.
  pflichtseiten: ['/impressum/'],

  // Die Startseite und je eine Seite der zwei Arten, auf denen die meisten Leute aus der Suche landen.
  messen: ['/', '/apero/abschiedsapero/', '/angebot/bergzauber/'],

  // Jede Seite trägt das ganze Bestellfenster mit allen Kreationen und Grössen, darum mehr als die üblichen 40 kB.
  htmlGrenze: 80_000,

  umzug: {
    // Gleiche Pfade bleiben bestehen (/angebot, /uebermich, /info, /impressum). Hier stehen nur die, die es neu nicht mehr gibt.
    weiterleitungen: { '/home': '/', '/cart': '/angebot/', '/checkout': '/angebot/' },
    // Alle Adressen aus der Sitemap der bisherigen Seite (Squarespace), plus Warenkorb.
    bisherigeAdressen: ['/', '/home', '/angebot', '/uebermich', '/info', '/impressum', '/cart'],
  },

  // Jede öffentliche Seite. Aus den Quellen entsteht das Änderungsdatum in der Sitemap. Es zählen nur Inhaltsdatei und
  // Seitenvorlage, nicht Kopf, Fuss und Stile: Sonst trüge nach jeder Kleinigkeit jede Seite ein neues Datum.
  seiten: [
    { pfad: '/', name: 'Startseite', kurz: 'Apéroplatten von Hand aus Villmergen, für private Anlässe und Firmen.', quellen: ['inhalt/texte', 'inhalt/kreationen', 'inhalt/firmen.json', 'inhalt/stimmen.json', 'src/pages/index.astro', 'src/components/kapitel'] },
    { pfad: '/angebot/', name: 'Kreationen', kurz: 'Alle Kreationen und Beilagen.', quellen: ['inhalt/kreationen', 'src/pages/angebot/index.astro'] },
    ...ausOrdner('kreationen', 'angebot', 'name', 'notiz', []),
    { pfad: '/preise/', name: 'Preise', kurz: 'Alle Preise je Kreation und Grösse, Beilagen, Depot.', quellen: ['inhalt/seiten/preise.md', 'src/pages/preise.astro', 'inhalt/kreationen', 'inhalt/seiten/info.md', 'inhalt/texte/angebot.md'] },
    { pfad: '/firmenapero/', name: 'Firmenapéro', kurz: 'Apéro für Firmenanlässe.', quellen: ['inhalt/seiten/firmenapero.md', 'src/pages/firmenapero.astro', 'inhalt/kreationen', 'inhalt/firmen.json', 'src/components/Anlaesse.astro'] },
    ...ausOrdner('anlaesse', 'apero', 'kurz', 'lead', ['src/components/Anlaesse.astro']),
    { pfad: '/uebermich/', name: 'Über mich', kurz: 'Sibylle Brivio und ihr Weg zum Apérozauber.', quellen: ['inhalt/seiten/uebermich.md', 'src/pages/uebermich.astro'] },
    { pfad: '/info/', name: 'Gut zu wissen', kurz: 'Abholung, Lieferung, Depot und Bezahlung.', quellen: ['inhalt/seiten/info.md', 'src/pages/info.astro'] },
    { pfad: '/impressum/', name: 'Impressum', kurz: 'Impressum, AGB, Qualität und Hygiene, Datenschutz.', quellen: ['inhalt/recht', 'src/pages/impressum.astro'] },
  ],
};
