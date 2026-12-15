// Rechnet aus dem Originalsiegel die festen Markenbilder: Arbeitsfassungen für die Seite,
// Favicon, Touch-Icon und Vorschaubild. Die Vektordateien bleiben die Vorlage.
// Nur nötig, wenn sich das Logo ändert: `npm run markenbilder`.
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const quelle = 'src/assets/marke/siegel.svg';
const paper = '#f6f3ec';

const siegel = (kante) => sharp(quelle).resize(kante, kante).png().toBuffer();

await sharp({ create: { width: 96, height: 96, channels: 4, background: paper } })
  .composite([{ input: await siegel(96) }])
  .png()
  .toFile('public/favicon.png');

// Google verlangt ein Favicon als eigene Datei, quadratisch und ein Vielfaches von 48 Pixeln.
// Dazu /favicon.ico für Dienste, die nur dort nachsehen, und 192 Pixel für das Web-App-Manifest.
const flaeche = async (kante) =>
  sharp({ create: { width: kante, height: kante, channels: 4, background: paper } })
    .composite([{ input: await siegel(kante) }])
    .png()
    .toBuffer();

await sharp(await flaeche(192)).toFile('public/favicon-192.png');

// ICO mit eingebetteten PNG in 16, 32 und 48 Pixeln. Das Format ist schlicht genug für ein paar Zeilen.
const stufen = await Promise.all([16, 32, 48].map(flaeche));
const kopf = Buffer.alloc(6 + 16 * stufen.length);
kopf.writeUInt16LE(0, 0);
kopf.writeUInt16LE(1, 2);
kopf.writeUInt16LE(stufen.length, 4);
let versatz = kopf.length;
stufen.forEach((png, i) => {
  const kante = [16, 32, 48][i];
  const eintrag = 6 + 16 * i;
  kopf.writeUInt8(kante, eintrag);
  kopf.writeUInt8(kante, eintrag + 1);
  kopf.writeUInt16LE(1, eintrag + 4);
  kopf.writeUInt16LE(32, eintrag + 6);
  kopf.writeUInt32LE(png.length, eintrag + 8);
  kopf.writeUInt32LE(versatz, eintrag + 12);
  versatz += png.length;
});
await writeFile('public/favicon.ico', Buffer.concat([kopf, ...stufen]));

await sharp({ create: { width: 180, height: 180, channels: 4, background: paper } })
  .composite([{ input: await siegel(164) }])
  .png()
  .toFile('public/apple-touch-icon.png');

await sharp({ create: { width: 1200, height: 630, channels: 4, background: paper } })
  .composite([{ input: await siegel(540) }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/vorschau.jpg');

// Arbeitsfassungen: gross genug für jede Verwendung, den Rest rechnet der Bau.
for (const name of ['siegel', 'siegel-weiss']) {
  await sharp(`src/assets/marke/${name}.svg`)
    .resize(960, 960)
    .webp({ lossless: true })
    .toFile(`src/assets/marke/${name}.webp`);
}

console.log('Markenbilder geschrieben.');
