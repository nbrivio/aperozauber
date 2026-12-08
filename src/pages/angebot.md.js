// Markdown-Fassung von /angebot/ für Assistenten, aus denselben Inhaltsdateien wie die Seite.
import { angebotMarkdown } from '../inhalt/markdown.js';

export const GET = ({ site }) => angebotMarkdown(site);
