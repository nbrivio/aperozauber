# Entscheide

Stand: 13. November 2026. Grundlage sind die Brand Guidelines 1.0 und der Umsetzungsauftrag.

## Entschieden

- **Gerüst:** Astro mit statischer Ausgabe, Auslieferung über GitHub Actions. Die Testadresse läuft auf GitHub Pages.
- **Vorlage ist der Prototyp:** Aufbau, Texte, Farben, Schriftgrössen und alle Bewegungen der Startseite sind aus dem Prototyp übernommen.
- **Siegel:** fliegt und rollt nicht. Im Auftakt steht es gross über dem Fenster und blendet mit der Einladung aus. Gleichzeitig blendet der Kopf ein, in dem es klein und fest links steht. Es ist nie zweimal gleichzeitig zu sehen. Im Fuss steht es weiss auf Deep Pine.
- **Farben und Schriften:** nach Brand Guidelines 1.0. Instrument Serif für Titel, DM Sans für Text, Oooh Baby als Handschrift. Alle selbst ausgeliefert.
- **Kein dunkles Farbschema:** Die Marke definiert eines, das helle.
- **Ein Raster für alles:** Kopf, Titel und Text teilen dieselbe linke Kante und dieselbe Breite (1320 Pixel, zwölf Spalten). Titel sind auf grossen Bildschirmen grösser gesetzt, Textblöcke hängen an einer Linie statt frei im Raum.
- **Blase:** Ein runder, von Hand geschnittener Knopf «Apéro anfragen» läuft unten rechts mit und öffnet das Bestellfenster. Dasselbe tut jeder andere Knopf zur Anfrage.
- **Bestellfenster:** Jede Kreation mit rundem Bild, Notiz und Preis, Mengen mit Plus und Minus, darunter die Angaben zum Anlass und die Vorschau der Nachricht. Ohne Skript steht dasselbe Formular im Kapitel Anfrage.
- **Versand:** Solange kein Empfänger gesetzt ist, öffnet «Anfrage senden» das Mailprogramm, und die Seite überträgt nichts. Mit der Variable `SITE_ANFRAGE_ZIEL` geht die Anfrage direkt an diese Adresse. Der Dank erscheint nur nach bestätigtem Versand, bei einem Fehler bleiben die Angaben stehen.

## Unterseiten und alte Adressen

- **Die vier alten Adressen bleiben bestehen.** `/angebot`, `/uebermich`, `/info` und `/impressum` sind auf der neuen Seite echte Seiten mit dem entsprechenden Inhalt. Es braucht dafür keine Weiterleitung, die indexierten Links führen direkt ans Ziel.
- **Je Kreation eine Seite** unter `/angebot/<name>/`, mit Grössen, Preisen und strukturierten Produktdaten. Dazu `/firmenapero/`.
- **Rechtstexte stehen einmal**, auf `/impressum/`: Impressum, AGB und Qualität & Hygiene im Wortlaut der bisherigen Seite, Datenschutz als Entwurf. Startseite und Fuss verweisen dorthin. Angepasst ist nur die Schreibweise: «Apérozauber» mit Akzent, typografischer Apostroph, Guillemets.
- **Über mich:** Text und Bild der bisherigen Seite. Auf der Startseite steht ein Auszug ohne Altersangabe, die ganze Fassung auf `/uebermich/`.
- **Gut zu wissen (`/info/`):** die Fragen der bisherigen Seite, durchgehend in der Du-Form. Der Satz «Barzahlung ist nicht möglich» fehlt, weil die AGB Barzahlung erlauben. Ergänzt sind Allergien und Absage nach AGB.
- **Bestellfenster und Blase auf jeder Seite**, nicht nur auf der Startseite.
- **Kopf:** Die Navigation führt zu den Unterseiten: Kreationen, Für Firmen, Sibylle, Gut zu wissen, Instagram.
- **Strukturierte Daten:** lokales Unternehmen mit Adresse und Telefon, Produkt mit Preisspanne je Kreation, Pfad je Unterseite, Fragen und Antworten auf `/info/`. Eine Bewertung steht bewusst nicht drin: Eigene Sterne im Markup sind für lokale Unternehmen nicht zulässig.
- **`llms.txt`:** wird aus denselben Inhaltsdateien gebaut wie die Seiten.
- **Themenseiten je Anlass** unter `/apero/`: Geburtstag, Familienfest und Taufe, Abend mit Freunden, Weihnachten, Teamanlass, Kundenevent. Jede steht für sich (Entscheid 13.11.2026): Eine Übersicht `/apero/` gibt es nicht. Gefunden werden sie über die Suche (Verlinkung seit 1.12.2026, siehe unten), deshalb stehen sie in der Sitemap und in `llms.txt`. Jede Seite trägt alles selbst: eigenes Bild, eigener Text, passende Kreationen mit Preisen, Mengen, Abholung, Lieferung und Bezahlung, eigene Fragen, Ablauf und Anfrage. Dazu strukturierte Daten für das Angebot und die Fragen.
- **Entscheide vom 13.11.2026:** Barzahlung ist möglich. Geschenkboxen gibt es nicht, sie sind aus den AGB gestrichen. Die Altersangabe auf «Über mich» ist entfernt. Das Terrassenbild bleibt.

## Abweichungen vom Prototyp

Jede ist begründet, keine ändert das Bild.

- **Ruhige Fassung als Grundzustand:** Die Bewegung wird vom Skript eingeschaltet. Ohne Skript, bei einem Skriptfehler und bei reduzierter Bewegung steht dieselbe Seite ohne Scroll-Effekte da, mit allen Inhalten. Im Prototyp blieb der Titel ohne Skript unsichtbar.
- **Bilder:** AVIF und WebP in mehreren Grössen statt einer Datei. Die Vorlagen sind die Dateien aus dem Prototyp (760 und 1280 Pixel breit). Für grosse Bildschirme braucht es die Originale.
- **Schriften:** selbst ausgeliefert statt von Google geladen.
- **Felder «Noch etwas?» und «Antwort an?»:** zusätzlich in der Anfrage, für Wünsche und Allergien und für die Rückmeldung.
- **Komposition:** Versprechen, Ablauf, Sibylle, Anfrage, Rechtliches und Fuss sind auf grossen Bildschirmen neu gesetzt (Entscheid 13.11.2026). Der Ablauf steht als Liste neben dem Titel statt in vier schmalen Spalten.
- **Blase statt Knopf:** Der schwebende rechteckige Knopf ist durch die runde Blase ersetzt.
- **«Anfrage senden»:** ist ein echter Knopf des Formulars statt eines Verweises. Aussehen gleich.
- **Sibylle, mittlere Breiten:** Bild und Abstand werden zwischen 800 und 1060 Pixel schmaler, weil das Wort «zusammenkommen.» sonst über den Rand lief.
- **Fokus und Tastatur:** heller Fokusrahmen auf dunklen Flächen, grössere Klickflächen bei «Anfragen» und im Fuss, Kopf wird sichtbar, sobald die Tastatur ihn erreicht.
- **Überschriften für Vorleseprogramme:** der Bilderstapel und «Für Private, für Firmen» tragen je einen unsichtbaren Titel.
- **Hinweis unter der Anfrage:** beschreibt, was wirklich passiert, statt auf den Prototyp zu verweisen.
- **Datenschutz, Punkt WhatsApp:** entfällt bis Phase 7 und ist durch den Punkt E-Mail ersetzt.
- **Stimmen und Firmenlogos:** Die leeren Plätze erscheinen nur auf der Testadresse. Auf der richtigen Adresse fehlt der Teil, bis echte Einträge mit Einverständnis vorliegen.
- **Farbige Kacheln «Bild folgt»:** nur auf der Testadresse möglich, eine bestätigte Kreation verlangt ihr Bild.

## Umgesetzt, zur Bestätigung

- **Logo-Auslieferung:** Die Vektordatei bleibt die unveränderte Vorlage (430 KB). Für die Seite wird sie in passende Grössen gerechnet (4 bis 31 KB).
- **Favicon und Vorschaubild:** aus dem Siegel gerechnet. Die Guidelines sehen für Kleinformate ein reduziertes Zeichen vor, das es noch nicht gibt.
- **Telefonnummer im Fuss:** wie im Prototyp und im bisherigen Impressum.

## Unterschiede zwischen den Vorlagen

- **Startseite:** Die Guidelines nennen acht Kapitel, der Umsetzungsauftrag zehn in anderer Reihenfolge (Kreationen vor Sibylle). Es gilt der Umsetzungsauftrag als jüngerer Stand.
- **Navigation:** gebaut wie im Prototyp: Die Idee, Kreationen, Sibylle, Einblicke, Instagram. Auf dem Handy zeigt der Kopf nur Marke und Knopf, ein Menü gibt es dort nicht.
- **Schriften:** Die Guidelines führen die Schriftwahl als Vorschlag, der Umsetzungsauftrag als entschieden. Gebaut ist die Wahl aus dem Umsetzungsauftrag.
- **Oooh Baby:** steht im Umsetzungsauftrag, nicht in den Guidelines.
- **Häufige Fragen als strukturierte Daten:** bringen in der Google-Suche keine eigene Darstellung mehr. Sinnvoll bleiben sie für Assistenten, sofern die Fragen sichtbar auf der Seite stehen.

## Sprache und Preise (14.11.2026)

- **Titel ohne Schlusspunkt:** Titel der ersten und zweiten Ebene enden nicht mit einem Punkt. Das Seiten-Gate prüft es.
- **Grössen ausgeschrieben:** «Jede Platte gibt es in drei Grössen: S für 4 bis 6 Personen, M für 6 bis 10 Personen und L für 10 bis 16 Personen».
- **Preise je Grösse auf jeder Karte:** Jede Kreation zeigt S, M und L mit Personenzahl und Preis, wie auf der bisherigen Seite. Im Bestellfenster stehen die drei Preise unter dem Namen.

## Themenseiten nach Persona (14.11.2026)

Jede Themenseite spricht die eine Person an, die den Apéro organisiert, in der Du-Form. Aufbau: Titel und Knopf zum Anlass, ihre Lage in eigenen Worten, «Das nehme ich dir ab» mit drei Punkten, passende Kreationen mit Preisen, Ruf zur Anfrage mitten auf der Seite, Ablauf, Fragen, Abholung und Bezahlung, Anfrage. Die Tabelle «Wie viel braucht es?» entfällt, die Grössen stehen bei jeder Kreation. Die Anfrage trägt den Anlass im Betreff und im Text.

| Seite | Wer organisiert | Was diese Person beschäftigt |
| --- | --- | --- |
| `/apero/geburtstag/` | Gastgeberin oder Gastgeber | Am eigenen Fest in der Küche stehen, Menge, Überraschung |
| `/apero/familienfest/` | Wer in der Familie an alles denkt | Für Gross und Klein, Allergien, bei den Gästen sein |
| `/apero/freunde/` | Wer einlädt | Aufwand nach der Arbeit, sich dazusetzen können |
| `/apero/weihnachten/` | Wer an den Festtagen kocht | Einen Punkt abgeben, Fristen, Abholtermin |
| `/apero/teamanlass/` | Wer den Auftrag bekommen hat | Wenig Aufwand, ein Vorschlag zum Weitergeben, Rechnung |
| `/apero/kundenevent/` | Wer den Anlass verantwortet | Erster Eindruck, Verbindlichkeit, Lieferung an den Ort |
| `/apero/abschiedsapero/` | Kollegin, Kollege oder Assistenz | Würdiger Abschied, persönliche Note, Firma zahlt oder Team sammelt |
| `/apero/weihnachtsapero-firma/` | Wer im Dezember den Teamapéro organisiert | Klarer Vorschlag mit Preis, alle im Team, Rechnung |

- **Fuss:** Die Zeile mit Kreationen, Firmenapéro, Über mich und Gut zu wissen entfällt, sie stand schon im Kopf. Es bleiben die Rechtstexte.
- **Anfrage:** Unter dem Formular stehen Verweise auf AGB und Datenschutz.
- **Abgleich mit den AGB:** Absage nennt überall auch die Spezialprodukte (AGB Punkt 9). Die Info-Seite sagt, dass es Auskunft zu Allergenen gibt. Datenschutz ergänzt um Weitergabe, freiwillige Angaben zu Allergien und Herausgabe.
- **Fragen zum Aufklappen (14.11.2026):** Auf den Themenseiten stehen «Fragen dazu» und «Abholung, Lieferung und Bezahlung» als Fragen, die Antwort öffnet sich auf Wunsch. Ohne Skript, mit Tastatur bedienbar, die Antworten bleiben im HTML. Auch die Fragen auf `/info/` klappen auf.
- **Ablauf mit Zeichnungen (14.11.2026):** Die vier Schritte tragen je eine kleine Zeichnung von Hand (Kalender, Zettel, Brett, Gläser), auf Startseite, Firmenseite und Themenseiten. Sie liegen in `src/components/Schritte.astro`.

## Umbrüche und Firmenlogos (15.11.2026)

- **Saubere Umbrüche in Titeln:** Jeder Satz eines Titels steht auf eigener Zeile («Das Beste am Apéro?» / «Die Menschen drumherum»). Das gilt automatisch für alle Titel aus den Inhaltsdateien. Ein senkrechter Strich `|` im Titel setzt einen Umbruch von Hand. Fliesstext lässt kein einzelnes Wort allein auf der letzten Zeile.
- **Firmenlogos:** Kaiser & Korn und Feldhaas stehen unter «Mit diesen Firmen arbeite ich regelmässig zusammen» (Wortlaut seit 15.11.2026), freigestellt, einfarbig in der Schriftfarbe und mit Verweis auf die Website. Neue Logos: Datei nach `src/assets/firmen/`, Eintrag in `inhalt/firmen.json`.
- **Themenseiten mit weniger Text (15.11.2026):** Statt zwei Absätzen steht ein einziger Satz zur Lage der Person, gross gesetzt neben zwei Bildern. «Das nehme ich dir ab» steht in drei Spalten. Aus zwei Frageblöcken wird einer, «Gut zu wissen», mit höchstens drei eigenen Fragen und Abholung, Lieferung, Bezahlung. Absage und Kühlung stehen nur noch auf `/info/` und in den AGB. Das gilt nur für die Themenseiten.

## Neue Bilder (15.11.2026)

Aus 72 neuen Fotos sind 42 eingebaut, jedes mit Alt-Text. Die Originale liegen im Ordner `Website` auf dem Computer, im Repository liegen die aufbereiteten Fassungen unter `src/assets/bilder/`.

- **Startseite:** Auftakt mit der üppigen Platte, rundes Porträt und Gartenbild von Sibylle, Bilderstapel mit fünf Bildern. Das letzte zeigt Hände am Tisch: «Und dann greifen alle zu».
- **Kreationen:** Jede der sieben Karten hat ein Foto, «Bild folgt» gibt es nicht mehr.
- **Themenseiten:** Jede hat ein eigenes Titelbild und zwei eigene Bilder, passend zum Anlass: Geburtstagsballon, weiss gedeckter Festtisch, Korb in der Blumenwiese, Platten im Schnee, Buffet im Laden, Tisch mit mehreren Platten. Kein Foto steht auf zwei Themenseiten.
- **Neue Themenseite** `/apero/neujahrsapero-firma/` für den Neujahrsapéro von Firmen und Teams.

## Feinschliff (15.11.2026, Nachmittag)

- **Sibylle:** Im Kapitel «Ich bin Sibylle» und auf «Über mich» steht wieder das Terrassenbild. Das runde Porträt oben bleibt das neue.
- **Startseite:** Der Block «Für Private / Für Firmen» ist entfernt.
- **Bilderstapel:** Der Takt richtet sich nach der Anzahl Bilder. Vorher war er auf vier Bilder fest eingestellt, das fünfte kam nicht ganz an.
- **Umbrüche:** «Ich kümmere mich um den Apéro.» / «Du um die Menschen.» und die drei Sätze darunter stehen je auf eigener Zeile.
- **Themenseiten:** Der Abschnitt mit der Frage und dem zweiten Knopf in der Seitenmitte entfällt. Die drei Punkte unter «Das nehme ich dir ab» haben je nur noch einen kurzen Satz.
- **Logowand:** sie & er ist dazugekommen, die Überschrift lautet «Mit diesen Firmen arbeite ich regelmässig zusammen».
- **Kundenstimmen aus Google (15.11.2026):** Die Stimmen sind wörtliche Auszüge aus Google-Rezensionen, mit Vorname, erstem Buchstaben des Nachnamens und dem Vermerk «Google-Rezension». Neue Stimmen kommen in `inhalt/stimmen.json`. Sterne stehen nicht im Seitencode.
- **Firmenseite neu (15.11.2026):** Titelbild mit Sibylle am Buffet, sechs Bilder als Fläche, vier kurze Punkte, die vier Platten als Karten mit Bild und Preisen, die Logowand, der Ablauf. Vorher standen dort Listen ohne Bild.
- **Über mich:** unter dem Text sechs Bilder von Platten und Broten mit Verweis auf alle Kreationen, für alle, die direkt auf dieser Seite landen.
- **Rundes Porträt:** wieder das frühere Bild im Gegenlicht. Im Terrassenbild ist das Gesicht für einen runden Ausschnitt zu klein.
- 16.11.2026: Allergenliste je Kreation nicht nötig (Entscheid Nicolas). Die AGB (Punkt 8) nennen die möglichen Allergene, die Info-Seite sagt «auf Anfrage». Alle Kreationen bestätigt, Prüfregel entfernt.

## Indexierung der Themenseiten (1.12.2026)

Die Search Console meldete `/apero/teamanlass/` als «Gefunden, zurzeit nicht indexiert»: Google kannte die Seite nur aus der Sitemap und hat sie nicht gecrawlt. Der Entscheid vom 13.11.2026 (Themenseiten nirgends verlinkt) ist deshalb angepasst:

- **Fuss jeder Seite:** Zeile «Apéro für jeden Anlass» mit allen Themenseiten, gruppiert nach Privat, Firmen und Region.
- **`/firmenapero/`:** Bildkacheln «Für jeden Firmenanlass» mit den fünf Firmenanlässen.
- **Themenseiten:** unten «Weitere Anlässe» als Bildkacheln, gleiche Art (privat oder Firma). Die Ortsseite zeigt alle Anlässe.
- **Startseite:** kein eigener Block, die Verbindung läuft über den Fuss.
- **Sitemap:** jede Adresse mit `lastmod`, aus dem Git-Datum der Dateien, die den Inhalt der Seite tragen. Kopf, Fuss und Stile zählen nicht.
- **`/home`:** GitHub Pages kann keine 301 senden. Die Weiterleitungsseite trägt deshalb kein `noindex` mehr. Eine sofortige Weiterleitung per Meta-Angabe wertet Google als dauerhaft, die Adresse erscheint dann als «Seite mit Weiterleitung» und gibt ihre Wirkung an die Startseite weiter.
- **Seiten-Gate:** prüft jetzt das Gegenteil von vorher: Jede Themenseite muss von der Startseite aus verlinkt sein und in der Sitemap ein Änderungsdatum tragen.

## Ortsseiten und Saison (2.12.2026)

- **Ortsseiten:** Freiamt, Wohlen, Bremgarten, Muri und Lenzburg unter `/apero/<ort>/`, je mit eigenem Bild, eigenem Bezug zum Ort und eigenen Fragen. Strukturierte Daten nennen den Ort als Liefergebiet. Im Fuss stehen sie unter «Region».
- **Suchtitel:** Themenseiten tragen Verb, Preis und Region, etwa «Abschiedsapéro bestellen: Apéroplatten ab CHF 70, Aargau». `{ab}` im Seitentitel und in der Beschreibung wird beim Bau durch den tiefsten Plattenpreis der passenden Kreationen ersetzt, damit der Preis nie veraltet.
- **Marke im Titel:** nur, wo sie unter 62 Zeichen Platz hat, sonst in Kurzform «Apérozauber» oder gar nicht. Die Suchbegriffe vorne gehen vor.
- **Saisonale Frist:** Eine Themenseite kann eine Frist tragen (`frist` mit Text, von, bis). Sie steht gut sichtbar über dem Knopf und verschwindet nach «bis» von selbst. Aktuell auf Weihnachten, Weihnachtsapéro für Firmen und Neujahrsapéro.
- **Alt-Texte:** Die kleinen runden Bilder im Bestellfenster, das Siegel im Kopf und das Instagram-Zeichen tragen bewusst ein leeres Alt. Der Name steht jeweils direkt daneben oder im Link, ein Alt-Text würde ihn Vorleseprogrammen doppelt vorlesen. Die grossen Bilder derselben Kreationen tragen ihre Alt-Texte auf den Kreationsseiten.

## KI-Suche: Einstiegspreis und Vorschaubild (2.12.2026)

- **Einstiegspreis:** Der tiefste Plattenpreis aller Kreationen (heute CHF 70 für 4 bis 6 Personen) steht in der Beschreibung der Startseite, als `priceRange` in den strukturierten Daten und im ersten Absatz der `llms.txt`. Er wird beim Bau aus den Kreationen berechnet.
- **Vorschaubild:** Jede Seite trägt als `og:image` ein eigenes Foto im Format 1200 × 630, nie mehr das Logo. Themenseiten und Kreationen ihr eigenes Bild, sonst die Platte mit Nelken. Bilder unter 1200 Pixel Breite (etwa das Porträt) fallen auf die Platte zurück. Hintergrund: Eine KI-Suche zeigte neben Apérozauber ein fremdes Foto.
- **Liefergebiet** in den strukturierten Daten des Betriebs: Freiamt, Wohlen, Bremgarten, Muri, Lenzburg.
- **Bing:** bewusst nicht eingerichtet.

## Lesbarkeit für Assistenten (8.12.2026)

Umsetzung eines Audits zur Lesbarkeit für KI-Assistenten und Suche. Kein neuer Werbetext: Jeder Satz stammt aus den bestehenden Inhaltsdateien.

- **Eine Quelle für Preise:** `inhalt/kreationen/` speist Karten, Kreationsseiten, `/preise/`, die strukturierten Daten und die Markdown-Fassungen. Eine Preisänderung ist eine Änderung an einer Stelle.
- **`/preise/`:** alle Platten je Grösse, die Beilagen und die Fragen zu Abholung, Lieferung, Bezahlung und Absage, wörtlich aus `inhalt/seiten/info.md`. Nicht in der Hauptnavigation, verlinkt im Fuss («Alle Preise») und auf `/angebot/`.
- **Strukturierte Daten:** Jede Kreationsseite nennt je Grösse ein eigenes Angebot mit Preis statt einer Spanne. Startseite, `/angebot/` und `/preise/` tragen im Betrieb den ganzen Angebotskatalog.
- **Markdown-Fassungen:** `/angebot.md`, `/preise.md`, `/firmenapero.md` und `/info.md`, beim Bau erzeugt. Die HTML-Seiten verweisen im Kopf darauf, jede Seite zusätzlich auf `/llms.txt`.
- **robots.txt:** Auf der richtigen Adresse sind Suchdienste und Assistenten zusätzlich namentlich willkommen (Liste in `kern/crawler.js`). Die Testadresse bleibt gesperrt. Die Vermerk-Prüfung lässt genau diese offiziellen Kennungen zu.
- **Bewusst nicht:** Ein Formular als aufrufbares Werkzeug für Assistenten lohnt sich erst, wenn die Anfrage serverseitig entgegengenommen wird.

## Search-Console-Analyse (15.12.2026)

Umsetzung der Massnahmen, die innerhalb von GitHub Pages möglich sind. Der Umzug auf eine andere Plattform (M7), echte 301 und Sicherheitsheader als HTTP-Kopfzeilen bleiben offen, solange es keine Lösung mit Edge-Regeln gibt.

- **Bilder für den Crawler (M14):** Das Ersatzbild im `<img>` jeder `<picture>` war das Original als PNG, bis 7 MB je Bild. Browser laden es nie, der Bild-Crawler von Google schon: daher rund 1 MB je Crawl-Anfrage. Alle Fotos laufen jetzt über `src/components/Foto.astro`: Ersatzbild als JPEG, höchstens so breit wie die grösste Stufe. Der Ordner `_astro` schrumpft von 427 MB auf 40 MB.
- **Bild-Sitemap (M14):** `sitemap-0.xml` nennt je Seite die Fotos mit Alt-Text aus dem Hauptinhalt.
- **Favicon (M1):** Das bisherige Favicon war schon eine echte PNG-Datei (96 × 96), kein Data-URI. Neu dazu `/favicon.ico` (16, 32, 48) und `/favicon-192.png`, gerechnet von `npm run markenbilder`.
- **Manifest und security.txt (M18):** `/manifest.webmanifest` ohne Service Worker, `/.well-known/security.txt` mit Ablaufdatum ein Jahr nach dem Bau.
- **Suchtitel (M4):** Startseite unter 60 Zeichen, «Apéroplatten bestellen» vorne. Kreationen tragen eigene `seitentitel` und `beschreibung`, `{preis}` wird beim Bau aus derselben Datei eingesetzt. Abschiedsapéro spricht die Person an, die organisiert (Menge, Zusammenlegen, Preis), Familienfest und `/angebot/` tragen den Einstiegspreis. Fehler behoben: Die automatische Beschreibung strich bei kurzen Texten das letzte Wort («… im.»).
- **Anfrage (M3):** Klappt der Versand nicht oder hängt er länger als 15 Sekunden, steht unter der Meldung ein Verweis, der das Mailprogramm mit derselben Anfrage öffnet. WhatsApp steht wie bisher daneben.
- **Ladezeit (M15):** Die Laborprüfung mit Budgets gab es schon für die Startseite. Sie misst jetzt auch `/apero/abschiedsapero/` und `/angebot/bergzauber/`.
- **Interne Links (M17):** Jede Kreationsseite zeigt die Themenseiten, auf denen sie empfohlen wird.
- **Tabelle `zugriffe`:** ist kein Besucherzähler, sondern die Mengenbegrenzung des Formulars. Sie wird nach 24 Stunden geleert und ist deshalb meist leer. Für die Messung (M2) braucht es einen eigenen Weg.
- **Bing und IndexNow (M16):** bleiben weg, Entscheid vom 2.12.2026.

## Entscheide zur Search-Console-Analyse (16.12.2026)

- **E2 Adresse:** Die strukturierten Daten nennen nur noch PLZ, Ort und Kanton, keine Strasse, gleich wie das Google-Unternehmensprofil. Impressum und Datenschutz nennen die Adresse weiterhin.
- **E3 Messung:** Jede Anfrage über das Formular bringt die Herkunft des Besuchs mit: erste Seite, Name der verweisenden Website, UTM-Angaben. Der Browser merkt sie sich nur im Tab (`sessionStorage`), kein Cookie, kein Analyse-Werkzeug. Gespeichert in `anfragen.daten.herkunft`, dazu eine Zeile «Gefunden über» in der Mitteilung an Sibylle. Datenschutz ergänzt.
- **E4 Bewertungen:** keine eigenen Bewertungen. `review` und `aggregateRating` bleiben weg.
- **E5 Neue Seiten:** `/apero/villmergen/`, `/apero/hochzeitsapero/`, `/apero/apero-riche/`.
- **E6 Versand:** Chutney und Feigensenf gibt es nur zum Abholen.

## Gemeinsame Basis (31.12.2026)

- **Kern:** Bau, Kopfangaben, Sitemap, Weiterleitungen und die allgemeinen Prüfungen kommen aus der gemeinsamen Basis der Websites (`kern/`, Fassung in `kern/stand.json`). Texte, Gestaltung, Bestellfenster und Anfrage-Funktion bleiben hier.
- **Entwürfe:** Der Kern hält einen Entwurf auf der richtigen Adresse nur zurück. Hier bricht der Bau weiterhin ab (`src/inhalt/freigabe.js`), damit Preise und Rechtstexte nie halb online gehen.
- **Trockenlauf:** Der eigene Job entfällt, weil die Seite live ist und der Hauptlauf dieselben Einstellungen prüft.

## Korrekturen aus der Prüfung Phase 6 (31.12.2026)

- **Pfeil im Auftakt:** Er wippt zweimal und bleibt dann stehen, damit keine Bewegung ohne Ende läuft.
- **Titel auf dem Startfoto:** Das Foto ist hinter dem Titel stärker abgedunkelt. Gemessen am gerenderten Bild erreicht der Titel überall mindestens 3:1.
- **Blase:** Auf Bildschirmen unter 700 Pixeln erscheint sie erst nach dem Auftakt und pausiert im Bilderstapel, weil sie dort auf dem Text lag. Der Knopf im Kopf bleibt sichtbar.
- **Hosting:** Die Website bleibt auf GitHub Pages. Nicolas nimmt das Restrisiko an, auch für die fehlenden Sicherheits-Kopfzeilen.
- **Preise:** «ab» ist eine Reserve für aufwändige Anfragen. Es fällt keine Mehrwertsteuer an, eine UID gibt es nicht. Das Depot von CHF 50 gilt.
- **Bilder und Stimmen:** Die Fotos stammen von Sibylle, die Google-Rezensionen und die Zustimmung der abgebildeten Personen sind bestätigt.
- **Legende im Bilderstapel** (Nicolas, 2. Jan. 27): Die Legende liegt hinter den Bildern und wechselt mit dem Scrollen. Vorher stand weisse Schrift kurz auf dem aufsteigenden Foto. Auf flachen Schirmen sind die Bilder kleiner, damit die Legende darunter Platz hat.

## Mängel aus dem Website OS (2.1.2027)

- **Schriften am Auftakt verglichen:** Instrument Serif, Cormorant Garamond, Fraunces und Playfair Display standen in gleicher Grösse auf der Startseite, am Desktop und am Telefon. Nur mit Instrument Serif bleibt «Die Menschen drumherum» am Desktop auf einer Zeile. Cormorant wirkt auf dem Foto zu fein, Fraunces und Playfair brauchen am Telefon eine Zeile mehr und drängen den Namen im Kopf an den Knopf. Empfehlung: Instrument Serif bleibt.
- **Depot:** steht neu in AGB Punkt 6, mit dem Betrag und der Rückzahlung wie auf der Info-Seite.
- **Firmenapéro:** Die Kreationen stehen unter «Das steht auf eurem Tisch».
- **Info-Seite:** Die Antwort zu den Zutaten ist um einen Satz kürzer.
