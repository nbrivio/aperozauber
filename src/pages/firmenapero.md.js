// Markdown-Fassung von /firmenapero/ für Assistenten, aus denselben Inhaltsdateien wie die Seite.
import { firmenaperoMarkdown } from '../inhalt/markdown.js';

export const GET = ({ site }) => firmenaperoMarkdown(site);
