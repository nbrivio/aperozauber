// Prüfungen, die nur für diese Website gelten. Sie laufen nach denen des Kerns.
import { readFile } from 'node:fs/promises';
import { relative } from 'node:path';
import { AxeBuilder } from '@axe-core/playwright';
import { dateien } from '../kern/pruefungen/dateien.mjs';

/** Nach dem Seiten-Gate. b.melde(ort, text) hält einen Befund fest. */
export async function gate({ b, seiten, unterpfad }) {
  // Jede Themenseite ist von der Startseite aus mit einem Klick erreichbar (Fuss).
  // Nur über die Sitemap gefunden, crawlt Google sie zu spät.
  const themen = seiten.map((datei) => relative('dist', datei)).filter((ort) => /^apero\/[^/]+\/index\.html$/.test(ort));
  if (themen.length === 0) b.melde('apero', 'keine Themenseite gebaut');
  const startseite = await readFile('dist/index.html', 'utf8');
  for (const ort of themen) {
    if (!startseite.includes(`href="${unterpfad}/${ort.replace('index.html', '')}"`)) b.melde(ort, 'von der Startseite aus nicht verlinkt');
  }
}

/** Nach dem Browser-Durchlauf. */
export async function browser({ b, browser, adresse, breiten }) {
  // Bestellfenster: öffnet über die Blase, besteht die Prüfung, rechnet die Vorschau und schliesst mit Escape.
  for (const [name, width, height] of [breiten[0], breiten[3]]) {
    const ort = `Bestellfenster (${name})`;
    const kontext = await browser.newContext({ viewport: { width, height } });
    const fenster = await kontext.newPage();
    fenster.on('console', (meldung) => meldung.type() === 'error' && b.melde(ort, `Konsole: ${meldung.text()}`));
    fenster.on('pageerror', (fehler) => b.melde(ort, `Skriptfehler: ${fehler.message}`));
    await fenster.goto(`${adresse}/`, { waitUntil: 'networkidle' });
    await fenster.mouse.wheel(0, height * 2);
    await fenster.locator('.blase.an').click();
    const dialog = fenster.locator('dialog[open]');
    if ((await dialog.count()) !== 1) {
      b.melde(ort, 'die Blase öffnet das Fenster nicht');
    } else {
      await dialog.locator('[data-schritt="1"]').first().click();
      await dialog.locator('#name').fill('Probe');
      const vorschau = await dialog.locator('[data-vorschau]').textContent();
      if (!/1 × /.test(vorschau) || !/Name: Probe/.test(vorschau)) b.melde(ort, 'die Vorschau zeigt die Angaben nicht');
      const breiter = await dialog.evaluate((e) => e.scrollWidth - e.clientWidth);
      if (breiter > 0) b.melde(ort, `Fenster läuft um ${breiter} Pixel über`);
      const { violations } = await new AxeBuilder({ page: fenster }).include('dialog').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      for (const v of violations) b.melde(ort, `${v.id}: ${v.help} (${v.nodes.length}x, ${v.nodes[0].target.join(' ')})`);
      await fenster.keyboard.press('Escape');
      if ((await fenster.locator('dialog[open]').count()) !== 0) b.melde(ort, 'Escape schliesst das Fenster nicht');
    }
    await kontext.close();
  }

  // Ohne JavaScript steht das Formular im Kapitel und ist zu sehen.
  for (const datei of await dateien('dist', '.html')) {
    if (!/<form[^>]*data-anfrage/.test(await readFile(datei, 'utf8'))) continue;
    const seite = `/${relative('dist', datei)}`.replace(/index\.html$/, '');
    const kontext = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const fenster = await kontext.newPage();
    await fenster.goto(adresse + seite, { waitUntil: 'load' });
    if (!(await fenster.locator('form[data-anfrage]').first().isVisible())) b.melde(`${seite} (ohne JavaScript)`, 'das Formular ist nicht sichtbar');
    await kontext.close();
  }
}
