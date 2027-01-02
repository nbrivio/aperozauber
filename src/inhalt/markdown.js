// Markdown-Fassungen der Hauptseiten für Assistenten (/angebot.md, /firmenapero.md, /preise.md, /info.md).
// Jeder Satz stammt aus denselben Inhaltsdateien wie die HTML-Seite, nichts wird doppelt gepflegt.
import { getCollection, getEntry } from 'astro:content';
import { betrieb } from './betrieb.js';
import { pfad } from '../../kern/pfad.js';
import { preiszeile, vonHand, richtpreis, fragenZuPreisen, sortiert } from './preis.js';

const klar = (text) => text.replaceAll(' ', ' ');
const zelle = (text) => klar(String(text)).replaceAll('|', '\\|');
const tabelle = (kopf, zeilen) => [`| ${kopf.join(' | ')} |`, `|${kopf.map(() => '---').join('|')}|`, ...zeilen.map((z) => `| ${z.map(zelle).join(' | ')} |`)];

async function quellen(site) {
  const voll = (ziel) => new URL(pfad(ziel), site).href;
  const { alle, platten, beilagen } = sortiert(await getCollection('kreationen'));
  const info = await getEntry('seiten', 'info');
  const anfrage = await getEntry('texte', 'anfrage');
  const angebot = (await getEntry('texte', 'angebot')).data;
  return { voll, alle, platten, beilagen, info, anfrage, angebot };
}

// Alle Platten haben dieselben Grössen. Weicht eine ab, passt die Übersicht nicht mehr und der Bau bricht ab.
function groessenkopf(platten) {
  const kopf = platten[0].data.groessen.map((g) => `${g.groesse} (${g.personen})`);
  for (const p of platten) {
    if (p.data.groessen.map((g) => `${g.groesse} (${g.personen})`).join() !== kopf.join()) {
      throw new Error(`${p.data.name} hat andere Grössen als die übrigen Platten, die Preisübersicht passt nicht mehr.`);
    }
  }
  return kopf;
}

const plattenTabelle = ({ platten, voll }) =>
  tabelle(
    ['Kreation', ...groessenkopf(platten)],
    platten.map((p) => [`[${p.data.name}](${voll(`/angebot/${p.id}/`)})`, ...p.data.groessen.map((g) => `ab CHF ${g.preis}`)]),
  );

const anfrageBlock = ({ anfrage, voll }) => [
  '## Anfrage',
  '',
  anfrage.body.trim(),
  '',
  `- Anfrageformular: ${voll('/')}`,
  `- E-Mail: ${betrieb.email}`,
  `- Telefon: ${betrieb.telefon}`,
  '',
];

const antwort = (q) => (frage) => q.info.data.fragen.find((f) => f.frage === frage)?.antwort;

const ausgabe = (zeilen) => new Response(`${zeilen.join('\n').trimEnd()}\n`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

export async function angebotMarkdown(site) {
  const q = await quellen(site);
  const allergien = antwort(q)('Was ist bei Allergien?');
  return ausgabe([
    '# Kreationen und Beilagen',
    '',
    `${q.angebot.etikett}.`,
    '',
    ...q.alle.flatMap(({ id, data: k, body }) => [
      `## ${k.name}${k.art === 'kreation' && k.notiz ? `, ${k.notiz}` : ''}`,
      '',
      body.trim(),
      '',
      ...(k.art === 'kreation' ? tabelle(['Grösse', 'Personen', 'Preis'], k.groessen.map((g) => [g.groesse, `${g.personen} Personen`, `ab CHF ${g.preis}`])) : [klar(preiszeile(k))]),
      '',
      `Mehr: ${q.voll(`/angebot/${id}/`)}`,
      '',
    ]),
    `${vonHand} ${richtpreis}`,
    '',
    ...(allergien ? [allergien, ''] : []),
    ...anfrageBlock(q),
  ]);
}

export async function preiseMarkdown(site) {
  const q = await quellen(site);
  return ausgabe([
    '# Preise',
    '',
    `${q.angebot.etikett}. ${richtpreis}`,
    '',
    '## Platten',
    '',
    ...plattenTabelle(q),
    '',
    '## Beilagen',
    '',
    ...tabelle(['Beilage', 'Preis'], q.beilagen.map((b) => [`[${b.data.name}](${q.voll(`/angebot/${b.id}/`)})`, preiszeile(b.data)])),
    '',
    '## Gut zu wissen',
    '',
    ...fragenZuPreisen(q.info.data).flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    `Mehr: ${q.voll('/info/')}`,
    '',
    ...anfrageBlock(q),
  ]);
}

export async function firmenaperoMarkdown(site) {
  const q = await quellen(site);
  const s = (await getEntry('seiten', 'firmenapero')).data;
  const ablauf = (await getEntry('texte', 'ablauf')).data;
  return ausgabe([
    '# Firmenapéro',
    '',
    s.lead,
    '',
    '## Für euren Anlass',
    '',
    ...s.punkte.map((p) => `- ${p.titel}: ${p.text}`),
    '',
    '## Das steht auf eurem Tisch',
    '',
    ...plattenTabelle(q),
    '',
    `## ${ablauf.titel}`,
    '',
    ...ablauf.punkte.map((p, i) => `${i + 1}. ${p.titel}: ${p.text}`),
    '',
    ...anfrageBlock(q),
  ]);
}

export async function infoMarkdown(site) {
  const q = await quellen(site);
  const s = q.info.data;
  return ausgabe([
    `# ${s.seitentitel}`,
    '',
    s.lead,
    '',
    '## Fragen und Antworten',
    '',
    ...s.fragen.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Etwas Eigenes?',
    '',
    q.info.body.trim(),
    '',
    ...anfrageBlock(q),
  ]);
}
