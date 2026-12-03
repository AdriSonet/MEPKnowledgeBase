// Idiomas de la presentación: castellano (origen), catalán e inglés.
// Cada texto en castellano se busca en i18n/strings.js ([es, ca, en]); si no está, se queda en castellano
// (en inglés, con punto decimal). El idioma sale de ?lang=es|ca|en o del último elegido.
import STR from '../i18n/strings.js';

export const LANGS = ['es', 'ca', 'en'];
const q = new URLSearchParams(location.search).get('lang');
const saved = localStorage.getItem('mep-lang');
const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
export const LANG = LANGS.includes(q) ? q : LANGS.includes(saved) ? saved : LANGS.includes(nav) ? nav : 'es';
if (LANGS.includes(q)) localStorage.setItem('mep-lang', LANG);
document.documentElement.lang = LANG;

const col = { ca: 1, en: 2 }[LANG];
const MAP = new Map();
if (col) for (const r of STR) if (r[col]) MAP.set(r[0], r[col]);

const seen = new Set(), missing = new Set();
window.__i18n = { seen, missing, LANG };
const num = s => LANG === 'en' ? s.replace(/(\d),(\d)/g, '$1.$2') : s;

export function tr(s) {
  if (s == null) return s;
  s = String(s);
  if (!/[a-zA-Záéíóúñü]/.test(s)) return num(s);
  seen.add(s);
  if (!col) return s;
  const t = MAP.get(s);
  if (t == null) { if (/[a-záéíóúñü]{2,}/.test(s)) missing.add(s); return num(s); }
  return t;
}

// dentro de LaTeX: \text{…}, subíndices con palabras y la coma decimal {,}
export function trTex(src) {
  if (!col) return src;
  let out = src.replace(/\\text\{([^}]*)\}/g, (m, w) => `\\text{${tr(w)}}`)
    .replace(/_\{([A-Za-záéíóúñ]{2,})\}/g, (m, w) => `_{${tr(w)}}`);
  if (LANG === 'en') out = out.replace(/\{,\}/g, '.');
  return out;
}

// cambia de idioma recargando la página en la misma diapositiva
export function setLang(l) {
  localStorage.setItem('mep-lang', l);
  const u = new URL(location.href); u.searchParams.set('lang', l); location.href = u.toString();
}
