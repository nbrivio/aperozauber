import { z } from 'astro/zod';
import roh from '../../inhalt/betrieb.json';

// Eine Quelle für Name, Ort und Kontakt: Seite, Fuss und strukturierte Daten lesen hier.
const schema = z.object({
  name: z.string().min(1),
  inhaberin: z.string().min(1),
  strasse: z.string().min(1),
  plz: z.string().regex(/^\d{4}$/),
  ort: z.string().min(1),
  land: z.string().length(2),
  email: z.email(),
  telefon: z.string().regex(/^\+41 \d{2} \d{3} \d{2} \d{2}$/),
  instagram: z.url(),
  kurznamen: z.array(z.string().min(1)).min(1),
  // Was der Betrieb anbietet, in den Worten der Kundschaft. Jeder Begriff muss sichtbar auf der Startseite stehen.
  produktbegriffe: z.array(z.string().min(1)).min(1),
});

export const betrieb = schema.parse(roh);

// WhatsApp-Direktlink auf dieselbe Nummer wie das Telefon im Impressum.
export const whatsapp = `https://wa.me/${betrieb.telefon.replace(/\D/g, '')}`;
