const betrag = (wert) => (Number.isInteger(wert) ? String(wert) : wert.toFixed(2));

/** Preiszeile einer Kachel: «ab CHF 100» für Kreationen, «CHF 6.50 pro Glas» für Beilagen. */
export function preiszeile(kreation) {
  if (kreation.art === 'beilage') return `CHF\u00a0${betrag(kreation.stueckpreis)} pro ${kreation.einheit}`;
  return `ab CHF\u00a0${betrag(Math.min(...kreation.groessen.map((g) => g.preis)))}`;
}

/** Preise je Grösse in einer Zeile: «S ab CHF 100, M ab CHF 120, L ab CHF 140». */
export const preisJeGroesse = (kreation) => kreation.groessen.map((g) => `${g.groesse} ab CHF\u00a0${betrag(g.preis)}`).join(', ');

/** Beschriftung des Mengenfelds einer Beilage in der Anfrage. */
export const mengenwort = (kreation) => (kreation.einheit === 'Brot' ? 'Stück' : kreation.einheit);

/** Günstigste Platte über alle Kreationen, etwa { preis: 70, personen: '4 bis 6' }. Für «ab»-Angaben auf der ganzen Website. */
export function einstieg(kreationen) {
  const groessen = kreationen.filter((k) => k.data.art === 'kreation').flatMap((k) => k.data.groessen);
  return groessen.reduce((tiefste, g) => (g.preis < tiefste.preis ? g : tiefste));
}

/** Satz zu jeder Platte, wörtlich wie auf den Kreationsseiten. */
export const vonHand = 'Jede Platte stelle ich von Hand zusammen, deshalb gleicht keine der anderen.';
export const richtpreis = 'Der Preis ist ein Richtpreis, verbindlich wird er mit meiner Bestätigung.';

// Fragen aus «Gut zu wissen», die zu den Preisen gehören. Sie stehen wörtlich auf /info/ und werden hier nur ausgewählt.
const preisfragen = ['Wie erfolgt die Abholung?', 'Lieferst du auch?', 'Wie kann ich bezahlen?', 'Kann ich wieder absagen?'];

/** Die Fragen zu Abholung, Depot, Lieferung, Bezahlung und Absage aus der Info-Seite. Bricht ab, wenn eine fehlt. */
export function fragenZuPreisen(info) {
  return preisfragen.map((frage) => {
    const treffer = info.fragen.find((f) => f.frage === frage);
    if (!treffer) throw new Error(`Frage für die Preisseite fehlt in inhalt/seiten/info.md: «${frage}»`);
    return treffer;
  });
}

/** Kreationen in der Reihenfolge der Website, getrennt nach Platten und Beilagen. */
export function sortiert(kreationen) {
  const alle = [...kreationen].sort((a, b) => a.data.reihenfolge - b.data.reihenfolge);
  return { alle, platten: alle.filter((k) => k.data.art === 'kreation'), beilagen: alle.filter((k) => k.data.art === 'beilage') };
}
