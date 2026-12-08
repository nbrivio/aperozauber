// Markdown-Fassung von /info/ für Assistenten, aus denselben Inhaltsdateien wie die Seite.
import { infoMarkdown } from '../inhalt/markdown.js';

export const GET = ({ site }) => infoMarkdown(site);
