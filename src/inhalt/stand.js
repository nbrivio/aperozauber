// Datum der letzten inhaltlichen Änderung je Seite, für <lastmod> in der Sitemap.
// Massgeblich sind nur die Dateien, die den Inhalt der Seite tragen: Inhaltsdatei und Seitenvorlage.
// Kopf, Fuss und Stile zählen nicht, sonst trüge nach jeder Kleinigkeit jede Seite ein neues Datum,
// und Google würde der Angabe nicht mehr trauen.
import { execFileSync } from 'node:child_process';

const quellen = (pfad) => {
  const teile = pfad.split('/').filter(Boolean);
  const [bereich, name] = teile;
  if (teile.length === 0) {
    return ['inhalt/texte', 'inhalt/kreationen', 'inhalt/firmen.json', 'inhalt/stimmen.json', 'src/pages/index.astro', 'src/components/kapitel'];
  }
  if (bereich === 'angebot') {
    return name ? [`inhalt/kreationen/${name}.md`, 'src/pages/angebot/[id].astro'] : ['inhalt/kreationen', 'src/pages/angebot/index.astro'];
  }
  if (bereich === 'apero') return [`inhalt/anlaesse/${name}.md`, 'src/pages/apero/[id].astro', 'src/components/Anlaesse.astro'];
  if (bereich === 'firmenapero') {
    return ['inhalt/seiten/firmenapero.md', 'src/pages/firmenapero.astro', 'inhalt/kreationen', 'inhalt/firmen.json', 'src/components/Anlaesse.astro'];
  }
  if (bereich === 'preise') return ['inhalt/seiten/preise.md', 'src/pages/preise.astro', 'inhalt/kreationen', 'inhalt/seiten/info.md', 'inhalt/texte/angebot.md'];
  if (bereich === 'impressum') return ['inhalt/recht', 'src/pages/impressum.astro'];
  return [`inhalt/seiten/${bereich}.md`, `src/pages/${bereich}.astro`];
};

/**
 * Letzte Änderung einer Seite als ISO-Datum, oder undefined, wenn Git sie nicht kennt
 * (etwa in einer Kopie ohne Verlauf). Dann fehlt die Angabe lieber, als dass sie falsch ist.
 */
let vollerVerlauf;
export function stand(pfad) {
  try {
    // In einer flachen Kopie trüge jede ältere Datei das Datum des ältesten geholten Commits.
    vollerVerlauf ??= execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim() === 'false';
    if (!vollerVerlauf) return undefined;
    const datum = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...quellen(pfad)], { encoding: 'utf8' }).trim();
    return datum || undefined;
  } catch {
    return undefined;
  }
}
