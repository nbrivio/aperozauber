import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const altText = z.string().min(12, 'Der Alt-Text beschreibt die Szene in einem Satz.');

const groesse = z.object({
  groesse: z.enum(['S', 'M', 'L']),
  personen: z.string().min(1),
  // Richtpreis «ab» in Franken.
  preis: z.number().positive(),
});

// Je Kreation und Beilage eine Datei, die Beschreibung steht unter den Angaben.
// Solange «bestaetigt» auf false steht, ist der Eintrag ein Entwurf: Er wird auf der
// Testadresse geduldet, eine Veröffentlichung auf der richtigen Adresse schlägt fehl.
const kreationen = defineCollection({
  loader: glob({ pattern: '*.md', base: './inhalt/kreationen' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string().min(1),
        art: z.enum(['kreation', 'beilage']),
        reihenfolge: z.number().int(),
        notiz: z.string().min(1).optional(),
        // Titel und Beschreibung für Suchmaschinen und geteilte Links. {preis} wird beim Bau durch die
        // Preiszeile ersetzt («ab CHF 100», «CHF 6.50 pro Glas»), damit der Preis nie veraltet.
        seitentitel: z.string().min(10).max(60).optional(),
        beschreibung: z.string().min(50).max(160).optional(),
        groessen: z.array(groesse).default([]),
        stueckpreis: z.number().positive().optional(),
        einheit: z.enum(['Brot', 'Glas']).optional(),
        allergene: z.array(z.string()).optional(),
        vegetarisch: z.boolean().optional(),
        bild: image().optional(),
        bildAlt: altText.optional(),
        // Farbe der Kachel, solange das Bild fehlt.
        ton: z.enum(['gruen', 'terrakotta', 'olive', 'fig', 'pine']).optional(),
        bestaetigt: z.boolean(),
      })
      .superRefine((k, ctx) => {
        const fehlt = (feld, text) => ctx.addIssue({ code: 'custom', path: [feld], message: text });
        if (k.bild && !k.bildAlt) fehlt('bildAlt', 'Jedes Bild braucht einen Alt-Text.');
        if (!k.bild && !k.ton) fehlt('ton', 'Ohne Bild braucht die Kachel einen Farbton.');
        if (k.art === 'kreation' && k.groessen.length === 0) fehlt('groessen', 'Grössen mit Preis fehlen.');
        if (k.art === 'beilage' && (!k.stueckpreis || !k.einheit)) fehlt('stueckpreis', 'Stückpreis und Einheit fehlen.');
        if (!k.bestaetigt) return;
        if (!k.notiz) fehlt('notiz', 'Ein bestätigter Eintrag braucht seine Notiz.');
        if (!k.bild) fehlt('bild', 'Ein bestätigter Eintrag braucht ein Bild.');
      }),
});

// Alle Texte der Startseite, je Kapitel eine Datei. Ein Teil zwischen Sternen im Titel
// wird in Handschrift gesetzt. Fliesstext steht unter den Angaben.
const texte = defineCollection({
  loader: glob({ pattern: '*.md', base: './inhalt/texte' }),
  schema: ({ image }) => {
    const mitBild = (objekt) =>
      objekt.refine((o) => !o.bild || o.bildAlt, { path: ['bildAlt'], message: 'Jedes Bild braucht einen Alt-Text.' });
    const punkt = mitBild(
      z.object({
        etikett: z.string().optional(),
        titel: z.string().min(1),
        text: z.string().optional(),
        liste: z.array(z.string()).optional(),
        knopf: z.string().optional(),
        wert: z.string().optional(),
        bild: image().optional(),
        bildAlt: altText.optional(),
      }),
    );
    return mitBild(
      z.object({
        kapitel: z.string().min(1),
        titel: z.string().min(1),
        etikett: z.string().optional(),
        hand: z.string().optional(),
        zeig: z.string().optional(),
        satz: z.string().optional(),
        knopf: z.string().optional(),
        punkte: z.array(punkt).optional(),
        // Kurze Texte der Bedienung, etwa Meldungen der Anfrage.
        meldungen: z.record(z.string(), z.string().min(1)).optional(),
        bild: image().optional(),
        bildAlt: altText.optional(),
        freigegeben: z.boolean(),
      }),
    );
  },
});

// Impressum, AGB, Qualität & Hygiene, Datenschutz. Entweder als Begriffe mit Text
// oder als Fliesstext im Wortlaut unter den Angaben.
const recht = defineCollection({
  loader: glob({ pattern: '*.md', base: './inhalt/recht' }),
  schema: z.object({
    titel: z.string().min(1),
    kurz: z.string().optional(),
    reihenfolge: z.number().int(),
    vermerk: z.string().optional(),
    quelle: z.string().optional(),
    punkte: z.array(z.object({ begriff: z.string().min(1), text: z.string().min(1) })).optional(),
    freigegeben: z.boolean(),
  }),
});

// Unterseiten: Über mich, Info, Firmenapéro.
const seiten = defineCollection({
  loader: glob({ pattern: '*.md', base: './inhalt/seiten' }),
  schema: ({ image }) =>
    z
      .object({
        titel: z.string().min(1),
        etikett: z.string().min(1),
        // Titel und Beschreibung für Suchmaschinen und geteilte Links.
        seitentitel: z.string().min(1),
        beschreibung: z.string().min(50).max(160),
        lead: z.string().optional(),
        fragen: z.array(z.object({ frage: z.string().min(1), antwort: z.string().min(1) })).optional(),
        punkte: z.array(z.object({ titel: z.string().min(1), text: z.string().min(1) })).optional(),
        bild: image().optional(),
        bildAlt: altText.optional(),
        // Sechs Bilder als Fläche: das erste steht gross.
        galerie: z.array(z.object({ bild: image(), bildAlt: altText })).length(6).optional(),
        quelle: z.string().optional(),
        freigegeben: z.boolean(),
      })
      .refine((o) => !o.bild || o.bildAlt, { path: ['bildAlt'], message: 'Jedes Bild braucht einen Alt-Text.' }),
});

// Themenseiten je Anlass unter /apero/. Jede steht für sich: Keine andere Seite
// verweist auf sie, und sie verweisen nicht aufeinander. Gefunden werden sie über
// die Suche, deshalb stehen sie in der Sitemap und in llms.txt.
const anlaesse = defineCollection({
  loader: glob({ pattern: '*.md', base: './inhalt/anlaesse' }),
  schema: ({ image }) => z.object({
    titel: z.string().min(1),
    etikett: z.string().min(1),
    // In Seitentitel und Beschreibung wird {ab} beim Bau durch den tiefsten Preis der passenden Kreationen ersetzt, etwa «CHF 70».
    seitentitel: z.string().min(1),
    beschreibung: z.string().min(50).max(160),
    lead: z.string().min(1),
    art: z.enum(['privat', 'firma']),
    reihenfolge: z.number().int(),
    // Kurzname für den Pfad, etwa «Geburtstag».
    kurz: z.string().min(1),
    // Nur bei Ortsseiten: der Ort. Dann ist die Seite kein Anlass und füllt das Formular nicht vor.
    ort: z.string().min(1).optional(),
    // Saisonale Frist, gross im Kopf der Seite, nur zwischen «von» und «bis» (der tägliche Neubau hält das aktuell).
    frist: z
      .object({
        text: z.string().min(1).max(90),
        von: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Datum als JJJJ-MM-TT'),
        bis: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Datum als JJJJ-MM-TT'),
      })
      .optional(),
    // Beschriftung des Knopfs, auf den Anlass bezogen.
    knopf: z.string().min(1),
    // Drei Dinge, die Sibylle der Person abnimmt, die den Apéro organisiert.
    abnehmen: z.array(z.object({ titel: z.string().min(1), text: z.string().min(1) })).length(3),
    bild: image(),
    bildAlt: altText,
    // Zwei weitere Bilder neben dem einen Satz, der die Lage der Person trifft.
    bilder: z.array(z.object({ bild: image(), bildAlt: altText })).length(2),
    // Dateinamen der passenden Kreationen, in der Reihenfolge der Empfehlung.
    kreationen: z.array(z.string()).min(1),
    fragen: z.array(z.object({ frage: z.string().min(1), antwort: z.string().min(1) })).min(2).max(3),
    freigegeben: z.boolean(),
  }),
});

export const collections = { kreationen, texte, recht, seiten, anlaesse };
