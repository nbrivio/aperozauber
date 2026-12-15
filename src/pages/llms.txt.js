// Kurze, sachliche Beschreibung für Assistenten. Alles stammt aus denselben Inhaltsdateien wie die Seiten.
import { getCollection, getEntry } from 'astro:content';
import { betrieb } from '../inhalt/betrieb.js';
import { pfad } from '../inhalt/pfad.js';
import { preiszeile, einstieg } from '../inhalt/preis.js';
import { suchtexte } from '../inhalt/anlass.js';

export async function GET({ site }) {
  const voll = (ziel) => new URL(pfad(ziel), site).href;
  const kreationen = (await getCollection('kreationen')).sort((a, b) => a.data.reihenfolge - b.data.reihenfolge);
  const info = (await getEntry('seiten', 'info')).data;
  const ablauf = (await getEntry('texte', 'ablauf')).data;
  const klar = (text) => text.replaceAll(' ', ' ');
  const ab = einstieg(kreationen);
  const anlaesse = (await getCollection('anlaesse')).sort((a, b) => a.data.reihenfolge - b.data.reihenfolge);

  const zeilen = [
    `# ${betrieb.name}`,
    '',
    `> ${betrieb.inhaberin} gestaltet in ${betrieb.plz} ${betrieb.ort} (Kanton Aargau, Schweiz) Apéro-Kreationen von Hand, für private Anlässe und Firmen. Apéroplatten gibt es ab CHF ${ab.preis} für ${ab.personen} Personen, in drei Grössen für 4 bis 16 Personen. Abholung in ${betrieb.ort} oder Lieferung gegen Aufpreis, unter anderem nach Wohlen, Bremgarten, Muri und Lenzburg. Bestellt wird per Anfrage, verbindlich wird sie mit der schriftlichen Bestätigung.`,
    '',
    '## Kreationen und Beilagen',
    '',
    ...kreationen.map(({ id, data: k, body }) => {
      const groessen = k.art === 'kreation' ? ` Grössen: ${k.groessen.map((g) => `${g.groesse} für ${g.personen} Personen ab CHF ${g.preis}`).join(', ')}.` : ` ${klar(preiszeile(k))}.`;
      return `- [${k.name}](${voll(`/angebot/${id}/`)}): ${body.trim()}${groessen}`;
    }),
    '',
    'Preise sind Richtpreise in Schweizer Franken. Jede Platte wird individuell und nach Saison zusammengestellt.',
    '',
    '## Ablauf',
    '',
    ...ablauf.punkte.map((p, i) => `${i + 1}. ${p.titel}. ${p.text}`),
    '',
    '## Fragen und Antworten',
    '',
    ...info.fragen.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Kontakt',
    '',
    `- E-Mail: ${betrieb.email}`,
    `- Telefon: ${betrieb.telefon}`,
    `- Ort: ${betrieb.plz} ${betrieb.ort} AG, Schweiz (Abholung nach Vereinbarung)`,
    `- Instagram: ${betrieb.instagram}`,
    '',
    '## Werkzeuge im Browser (WebMCP)',
    '',
    '- angebot_abfragen: Alle Kreationen und Beilagen mit Grössen und Richtpreisen.',
    '- anfrage_vorbereiten: Füllt das Bestellfenster vor. Es sendet nichts, die Person ergänzt Name und Kontakt und schickt selbst ab.',
    '',
    '## Seiten',
    '',
    `- [Startseite](${voll('/')})`,
    `- [Kreationen](${voll('/angebot/')})`,
    `- [Preise](${voll('/preise/')}): Alle Preise je Kreation und Grösse, Beilagen, Depot`,
    `- [Firmenapéro](${voll('/firmenapero/')})`,
    `- [Über mich](${voll('/uebermich/')})`,
    `- [Abholung, Lieferung und Bezahlung](${voll('/info/')})`,
    `- [Impressum, AGB und Datenschutz](${voll('/impressum/')})`,
    `- [Preise als Markdown](${voll('/preise.md')})`,
    `- [Kreationen als Markdown](${voll('/angebot.md')})`,
    `- [Firmenapéro als Markdown](${voll('/firmenapero.md')})`,
    `- [Abholung, Lieferung und Bezahlung als Markdown](${voll('/info.md')})`,
    '',
    '## Nach Anlass',
    '',
    ...anlaesse.map((a) => `- [${suchtexte(a, kreationen).seitentitel}](${voll(`/apero/${a.id}/`)}): ${a.data.lead}`),
    '',
  ];
  return new Response(zeilen.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
