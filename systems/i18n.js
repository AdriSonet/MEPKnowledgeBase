// Languages of the page: English (source), castellano and català.
//   tr('English text {0}', a)        short strings, looked up by their English text in i18n/strings-*.js, rows [en, es, ca]
//   tk('air.0.body', 'English…', a)  long prose, looked up by key in i18n/prose.es.js and i18n/prose.ca.js
//   num('12.5')                      decimal comma in es/ca; draw.js fx() and the chart route every number through it
// Language: ?lang=es|ca|en → last one chosen on any module (localStorage 'mep-lang') → browser language → Spanish.
// Without a browser (the tests under Node) it is English, or the MEP_LANG environment variable.
import UI from './i18n/strings-ui.js';
import STORY from './i18n/strings-story.js';
import SCENES from './i18n/strings-scenes.js';
import ES from './i18n/prose.es.js';
import CA from './i18n/prose.ca.js';

export const LANGS = ['es', 'ca', 'en'];
const browser = typeof document !== 'undefined' && typeof location !== 'undefined';
const store = { get() { try { return localStorage.getItem('mep-lang'); } catch { return null; } }, set(l) { try { localStorage.setItem('mep-lang', l); } catch {} } };
function pick() {
  if (!browser) { const e = globalThis.process?.env?.MEP_LANG; return LANGS.includes(e) ? e : 'en'; }
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) { store.set(q); return q; }
  const saved = store.get(); if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || '').slice(0, 2).toLowerCase();
  return LANGS.includes(nav) ? nav : 'es';
}
export const LANG = pick();
if (browser) document.documentElement.lang = LANG;

const col = { es: 1, ca: 2 }[LANG];
const MAP = new Map();
if (col) for (const r of [...UI, ...STORY, ...SCENES]) MAP.set(r[0], r[col]);
const PROSE = { es: ES, ca: CA }[LANG];

const missing = new Set();
(globalThis.window ?? globalThis).__i18n = { missing, LANG };

const bare = s => s.replace(/\|\w+$/, '');                           // 'dew point|mark': the same English in a place that needs another translation
const fill = (s, args) => args.length ? s.replace(/\{(\d)\}/g, (m, i) => args[i] ?? '') : s;
export const num = s => col ? String(s).replace(/(\d)\.(\d)/g, '$1,$2') : String(s);

export function tr(s, ...args) {
  if (s == null) return s;
  s = String(s);
  if (!col || !/[A-Za-z]{2,}/.test(s)) return fill(bare(s), args);
  const v = MAP.get(s);
  if (v == null) { missing.add(s); return fill(bare(s), args); }
  return fill(v, args);
}
export function tk(key, english, ...args) {
  if (!col) return fill(english, args);
  const v = PROSE[key];
  if (v == null) { missing.add(english); return fill(english, args); }
  return fill(v, args);
}

// changes language by reloading the page; main.js remembers the step being read
export function setLang(l) {
  if (!LANGS.includes(l) || !browser) return;
  store.set(l);
  const u = new URL(location.href); u.searchParams.set('lang', l); location.href = u.toString();
}
