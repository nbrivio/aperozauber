import { z } from 'astro/zod';
import { betrieb as angaben } from '../../kern/betrieb.js';

// Eine Quelle für Name, Ort und Kontakt: Seite, Fuss und strukturierte Daten lesen hier.
// Name, Person, E-Mail und Ort prüft der Kern. Hier steht, was diese Website zusätzlich verlangt.
export const betrieb = z
  .looseObject({
    strasse: z.string().min(1),
    plz: z.string().regex(/^\d{4}$/),
    land: z.string().length(2),
    telefon: z.string().regex(/^\+41 \d{2} \d{3} \d{2} \d{2}$/),
    instagram: z.url(),
    kurznamen: z.array(z.string().min(1)).min(1),
    // Was der Betrieb anbietet, in den Worten der Kundschaft. Jeder Begriff muss sichtbar auf der Startseite stehen.
    produktbegriffe: z.array(z.string().min(1)).min(1),
  })
  .parse(angaben);

// WhatsApp-Direktlink auf dieselbe Nummer wie das Telefon im Impressum.
export const whatsapp = `https://wa.me/${betrieb.telefon.replace(/\D/g, '')}`;
