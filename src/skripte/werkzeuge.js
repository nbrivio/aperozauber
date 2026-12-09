// Werkzeuge für Browser-Assistenten (WebMCP). Ein Assistent im Browser kann damit das Angebot lesen
// und eine Anfrage im Bestellfenster vorbereiten. Gesendet wird nie von hier aus: Name und Kontakt
// trägt die Person selbst ein und schickt die Anfrage mit dem eigenen Klick ab.

const kontext = document.modelContext ?? navigator.modelContext;
const formular = document.querySelector('[data-anfrage]');

const laengen = { ort: 200, wuensche: 1000 };
const hinweisPreis = 'Richtpreise in CHF je Stück, verbindlich erst mit der schriftlichen Bestätigung von Sibylle.';

const daten = () => JSON.parse(formular.dataset.katalog);
const katalog = () => daten().kreationen;

function kontakt() {
  const mail = formular.getAttribute('action').replace(/^mailto:/, '');
  return { email: mail, anfrage: `${location.origin}${location.pathname}#anfrage` };
}

function angebotAbfragen() {
  return {
    betrieb: daten().betrieb,
    hinweis: hinweisPreis,
    ablauf: 'Anfrage stellen, Sibylle bestätigt schriftlich. Abholung in Villmergen oder Lieferung gegen Aufpreis.',
    kreationen: katalog(),
    kontakt: kontakt(),
  };
}

const text = (wert, max) => (typeof wert === 'string' ? wert.trim().slice(0, max) : '');

function setze(name, wert) {
  const feld = formular.elements[name];
  if (feld && wert !== '' && wert !== undefined) feld.value = String(wert);
}

function anfrageVorbereiten(eingabe = {}) {
  const liste = katalog();
  const posten = Array.isArray(eingabe.posten) ? eingabe.posten.slice(0, 20) : [];
  const gewaehlt = [];

  for (const p of posten) {
    const gesucht = String(p?.kreation ?? '').trim().toLowerCase();
    const k = liste.find((e) => e.id === gesucht || e.name.toLowerCase() === gesucht);
    if (!k) return { error: `Unbekannte Kreation «${p?.kreation}». Gültig: ${liste.map((e) => e.id).join(', ')}.` };
    const anzahl = Number(p.anzahl ?? 1);
    let name = k.id;
    if (k.art === 'kreation') {
      const groesse = String(p.groesse ?? '').trim().toUpperCase();
      if (!k.groessen.some((g) => g.groesse === groesse)) {
        return { error: `${k.name} gibt es in den Grössen ${k.groessen.map((g) => g.groesse).join(', ')}.` };
      }
      name = `${k.id}-${groesse}`;
    }
    const feld = formular.elements[name];
    if (!feld || !Number.isInteger(anzahl) || anzahl < 1 || anzahl > Number(feld.max)) {
      return { error: `Anzahl für ${k.name} muss eine ganze Zahl von 1 bis ${feld?.max ?? 20} sein.` };
    }
    const groesse = k.art === 'kreation' ? ` ${feld.dataset.g}` : '';
    gewaehlt.push({ feld, anzahl, was: `${anzahl} × ${k.name}${groesse}` });
  }

  const gaeste = eingabe.gaeste === undefined ? '' : Number(eingabe.gaeste);
  if (gaeste !== '' && (!Number.isInteger(gaeste) || gaeste < 1 || gaeste > 500)) {
    return { error: 'Gäste muss eine ganze Zahl von 1 bis 500 sein.' };
  }
  const datum = text(eingabe.datum, 10);
  if (datum && (!/^\d{4}-\d{2}-\d{2}$/.test(datum) || new Date(`${datum}T23:59:59`) < new Date())) {
    return { error: 'Datum im Format JJJJ-MM-TT angeben, nicht in der Vergangenheit.' };
  }

  // Zuerst das Fenster öffnen: Es setzt ein bereits gesendetes Formular zurück.
  document.querySelector('a.blase[href$="#anfrage"]')?.click();

  // Eine neue Auswahl ersetzt die alte. Felder ohne Angabe bleiben, wie sie sind.
  if (Array.isArray(eingabe.posten)) for (const eingabefeld of formular.querySelectorAll('[data-p]')) eingabefeld.value = '0';
  for (const { feld, anzahl } of gewaehlt) feld.value = String(anzahl);
  setze('wieviele', gaeste);
  setze('wann', datum);
  setze('wo', text(eingabe.ort, laengen.ort));
  setze('wuensche', text(eingabe.wuensche, laengen.wuensche));
  formular.dispatchEvent(new Event('input', { bubbles: true }));
  if (!document.querySelector('[data-fenster]')?.open) formular.scrollIntoView({ block: 'start' });

  return {
    status: 'vorbereitet, nicht gesendet',
    auswahl: gewaehlt.map((g) => g.was),
    naechsterSchritt: 'Die Person prüft die Anfrage im Bestellfenster, ergänzt Name und Kontakt und sendet sie selbst ab.',
    hinweis: hinweisPreis,
  };
}

const werkzeuge = [
  {
    name: 'angebot_abfragen',
    description:
      'Listet alle Apéroplatten und Beilagen von Sibylle’s Apérozauber mit Inhalt, Grössen, Personenzahl und Richtpreis in CHF, dazu Ablauf und Kontakt.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => angebotAbfragen(),
  },
  {
    name: 'anfrage_vorbereiten',
    description:
      'Füllt das Bestellfenster der Website mit Auswahl, Gästezahl, Datum, Ort und Wünschen und öffnet es. Eine neue Auswahl ersetzt die alte, Felder ohne Angabe bleiben unverändert. Sendet nichts: Die Person ergänzt Name und Kontakt und schickt die Anfrage selbst ab. Kennungen der Kreationen liefert angebot_abfragen.',
    inputSchema: {
      type: 'object',
      properties: {
        posten: {
          type: 'array',
          maxItems: 20,
          items: {
            type: 'object',
            properties: {
              kreation: { type: 'string', description: 'Kennung oder Name, etwa "bergzauber" oder "brot"' },
              groesse: { type: 'string', enum: ['S', 'M', 'L'], description: 'Nur bei Platten' },
              anzahl: { type: 'integer', minimum: 1, maximum: 40 },
            },
            required: ['kreation'],
          },
        },
        gaeste: { type: 'integer', minimum: 1, maximum: 500 },
        datum: { type: 'string', format: 'date', description: 'JJJJ-MM-TT' },
        ort: { type: 'string', maxLength: laengen.ort, description: 'Abholung in Villmergen oder Lieferort' },
        wuensche: { type: 'string', maxLength: laengen.wuensche, description: 'Wünsche, Allergien, Anlass' },
      },
    },
    annotations: { readOnlyHint: false },
    execute: (eingabe) => anfrageVorbereiten(eingabe),
  },
];

if (kontext?.registerTool && formular?.dataset.katalog) {
  for (const werkzeug of werkzeuge) {
    // Ältere Fassungen antworten synchron, neuere mit einem Promise.
    try {
      Promise.resolve(kontext.registerTool(werkzeug)).catch((fehler) => console.warn(fehler));
    } catch (fehler) {
      console.warn(fehler);
    }
  }
}
