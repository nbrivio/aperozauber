// Hilfen für Themenseiten, gemeinsam für die Seite selbst und llms.txt.
import { heute } from '../../kern/hinweis.js';

/** Tiefster Plattenpreis unter den passenden Kreationen, etwa «CHF 70». Beilagen zählen nicht. */
export function abPreis(anlass, alleKreationen) {
  const preise = anlass.data.kreationen
    .map((id) => alleKreationen.find((k) => k.id === id))
    .filter((k) => k?.data.art === 'kreation')
    .flatMap((k) => k.data.groessen.map((g) => g.preis));
  if (preise.length === 0) throw new Error(`Anlass ${anlass.id}: keine Kreation mit Preis für {ab}.`);
  return `CHF ${Math.min(...preise)}`;
}

/** Seitentitel und Beschreibung mit eingesetztem Preis. */
export function suchtexte(anlass, alleKreationen) {
  const ab = abPreis(anlass, alleKreationen);
  const fuelle = (text) => text.replaceAll('{ab}', ab);
  return { seitentitel: fuelle(anlass.data.seitentitel), beschreibung: fuelle(anlass.data.beschreibung) };
}

/** Die saisonale Frist, falls sie heute gilt, sonst null. */
export function gueltigeFrist(anlass, stichtag = heute()) {
  const f = anlass.data.frist;
  return f && f.von <= stichtag && stichtag <= f.bis ? f.text : null;
}
