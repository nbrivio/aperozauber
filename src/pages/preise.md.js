// Markdown-Fassung von /preise/ für Assistenten, aus denselben Inhaltsdateien wie die Seite.
import { preiseMarkdown } from '../inhalt/markdown.js';

export const GET = ({ site }) => preiseMarkdown(site);
