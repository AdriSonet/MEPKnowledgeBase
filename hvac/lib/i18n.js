// Deck languages: English (source), Spanish and Catalan.
// Every English text is looked up in i18n/strings.js (rows [en, es, ca]); if it is not there it stays in English
// (with a decimal comma in es/ca). The language comes from ?lang=es|ca|en, the last one chosen on any
// module of the site (localStorage 'mep-lang') or the browser language.
import STR from '../i18n/strings.js';

export const LANGS = ['es', 'ca', 'en'];
const q = new URLSearchParams(location.search).get('lang');
const saved = localStorage.getItem('mep-lang');
const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
export const LANG = LANGS.includes(q) ? q : LANGS.includes(saved) ? saved : LANGS.includes(nav) ? nav : 'es';
if (LANGS.includes(q)) localStorage.setItem('mep-lang', LANG);
document.documentElement.lang = LANG;

const col = { es: 1, ca: 2 }[LANG];
const MAP = new Map();
if (col) for (const r of STR) if (r[col] != null) MAP.set(r[0], r[col]);

const seen = new Set(), missing = new Set();
window.__i18n = { seen, missing, LANG };
const NUM = /\d+(?:\.\d+)?/g;
const num = s => col ? s.replace(/(\d)\.(\d)/g, '$1,$2') : s;

// tr('Cooling: 12.3 kW') first looks for the exact text, then for the pattern 'Cooling: # kW'
// (every number replaced by #); the numbers go back in order, with a decimal comma.
export function tr(s) {
  if (s == null) return s;
  s = String(s);
  if (!/[a-zA-Z]/.test(s)) return num(s);
  seen.add(s);
  if (!col) return s;
  let t = MAP.get(s);
  if (t != null) return t;
  const nums = s.match(NUM);
  if (nums) {
    const key = s.replace(NUM, '#');
    t = MAP.get(key);
    if (t != null) { let i = 0; return t.replace(/#/g, () => num(nums[i++] ?? '')); }
    if (/[a-zA-Z]{3,}/.test(key)) missing.add(key);
  } else if (/[a-zA-Z]{3,}/.test(s)) missing.add(s);
  return num(s);
}

// inside LaTeX: \text{…} and word subscripts; decimal point → {,}
export function trTex(src) {
  if (!col) return src;
  return src.replace(/\\text\{([^}]*)\}/g, (m, w) => `\\text{${tr(w)}}`)
    .replace(/_\{([A-Za-z]{2,})\}/g, (m, w) => `_{${tr(w)}}`)
    .replace(/(\d)\.(\d)/g, '$1{,}$2');
}

// change language by reloading the page on the same slide
export function setLang(l) {
  localStorage.setItem('mep-lang', l);
  const u = new URL(location.href); u.searchParams.set('lang', l); location.href = u.toString();
}
