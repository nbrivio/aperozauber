// Gleitende Linie in der Hauptnavigation (nur mit Maus und auf grossen Bildschirmen).
// Sie liegt unter der aktuellen Seite, folgt der Maus und kehrt danach zurück.

function kopflinie() {
  const nav = document.querySelector('[data-kopf-nav]');
  if (!nav || !matchMedia('(hover: hover) and (min-width: 900px)').matches) return;
  const punkte = [...nav.querySelectorAll('a:not(.netz)')];
  const aktuell = punkte.find((a) => a.hasAttribute('aria-current'));

  function lege(ziel) {
    if (!ziel) {
      nav.style.setProperty('--linie-o', '0');
      return;
    }
    nav.style.setProperty('--linie-x', `${ziel.offsetLeft}px`);
    nav.style.setProperty('--linie-b', `${ziel.offsetWidth}px`);
    nav.style.setProperty('--linie-y', `${ziel.offsetTop + ziel.offsetHeight - 1}px`);
    nav.style.setProperty('--linie-o', '1');
  }

  // Ohne aktuelle Seite erscheint die Linie beim ersten Zeigen gleich an Ort und Stelle.
  function zeige(ziel) {
    if (nav.style.getPropertyValue('--linie-o') !== '1') {
      nav.setAttribute('data-ruhig', '');
      lege(ziel);
      nav.style.setProperty('--linie-o', '0');
      nav.offsetWidth;
      nav.removeAttribute('data-ruhig');
    }
    lege(ziel);
  }

  nav.setAttribute('data-ruhig', '');
  nav.setAttribute('data-gleitet', '');
  lege(aktuell);
  requestAnimationFrame(() => nav.removeAttribute('data-ruhig'));

  for (const a of punkte) {
    a.addEventListener('pointerenter', () => zeige(a));
    a.addEventListener('focus', () => zeige(a));
  }
  nav.addEventListener('pointerleave', () => lege(aktuell));
  nav.addEventListener('focusout', (e) => {
    if (!nav.contains(e.relatedTarget)) lege(aktuell);
  });
  // Schriften und Fenstergrösse verschieben die Punkte.
  document.fonts?.ready.then(() => nav.matches(':hover') || lege(aktuell));
  addEventListener('resize', () => lege(aktuell));
}

kopflinie();
