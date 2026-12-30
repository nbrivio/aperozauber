import { istLive } from '../../kern/stufe.js';

/**
 * Bricht den Bau auf der richtigen Adresse ab, wenn noch Entwürfe vorhanden sind.
 * Strenger als der Kern, der einen Entwurf nur zurückhält: Preise und Rechtstexte gehen nie halb online.
 */
export function verlangeFreigabe(eintraege, feld, bezeichnung) {
  if (!istLive) return;
  const offen = eintraege.filter((e) => !e.data[feld]).map((e) => e.id);
  if (offen.length > 0) {
    throw new Error(`${bezeichnung} ohne Freigabe: ${offen.join(', ')}`);
  }
}
