// Angebote als strukturierte Daten, aus denselben Inhaltsdateien wie Karten, Preisseite und Anfrage.
// Eine Preisänderung in inhalt/kreationen/ ändert damit auch jedes Markup.
import { pfad } from '../../kern/pfad.js';
import { sortiert } from './preis.js';

// Frische Lebensmittel: Die AGB sehen keine Rückgabe vor (inhalt/recht/agb.md). Ändert sich das dort, muss es auch hier stehen.
const keineRueckgabe = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'CH',
  returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
};

const verbindlich = 'Richtpreis, verbindlich mit der Bestätigung';

/** Je Grösse ein Angebot mit eigenem Preis, bei Beilagen eines mit dem Stückpreis. */
export function angebote(kreation, site) {
  const k = kreation.data;
  const anfang = new URL(pfad('/'), site).href;
  const url = new URL(pfad(`/angebot/${kreation.id}/`), site).href;
  const gemeinsam = {
    '@type': 'Offer',
    url,
    priceCurrency: 'CHF',
    availability: 'https://schema.org/InStock',
    seller: { '@id': `${anfang}#betrieb` },
    itemOffered: { '@id': `${url}#produkt` },
    hasMerchantReturnPolicy: keineRueckgabe,
    // shippingDetails fehlt bewusst: Abholung, Lieferung wird je Ort offeriert. Ein fixer Versandpreis wäre falsch.
  };
  if (k.art === 'beilage') {
    return [{ ...gemeinsam, name: `${k.name} (pro ${k.einheit})`, price: k.stueckpreis }];
  }
  return k.groessen.map((g) => ({
    ...gemeinsam,
    name: `${k.name} ${g.groesse} (${g.personen} Personen)`,
    price: g.preis,
    priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'CHF', minPrice: g.preis, description: verbindlich },
  }));
}

/** Alle Angebote als Katalog des Betriebs. Er steht auf der Startseite, auf /angebot/ und auf /preise/. */
export function katalog(kreationen, site) {
  const adresse = new URL(pfad('/preise/'), site).href;
  return {
    '@type': 'OfferCatalog',
    '@id': `${adresse}#katalog`,
    name: 'Apéro-Kreationen und Beilagen',
    url: adresse,
    itemListElement: sortiert(kreationen).alle.flatMap((k) => angebote(k, site)),
  };
}
