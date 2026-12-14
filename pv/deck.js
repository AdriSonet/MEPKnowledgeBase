// Monta la presentación Reveal.js a partir de los módulos de cada sección (mismo motor que la clase de psicrometría).
// Una diapositiva es { layout, title, steps, fig(F), html, notes, cite, live }:
//  - steps: una frase por cada pulsación de →. El paso 0 está en pantalla al abrir la diapositiva.
//  - fig(F): dibuja la figura. F.at(i) devuelve el grupo SVG que aparece en el paso i (0 = siempre).
//  - html: para diapositivas 'text'; todo elemento con data-step="i" aparece en el paso i.
// Cada elemento del paso i es un fragmento de Reveal con índice i − 1: la vista del ponente (S),
// la vista general (O) y la exportación a PDF (?print-pdf) siguen los mismos pasos.

import { el, C } from './lib/svg.js';
import { tr, trTex, LANG, LANGS, setLang } from './lib/i18n.js';
import S0 from './sections/s0-intro.js';
import S1 from './sections/s1-norma.js';
import S2 from './sections/s2-sol.js';
import S3 from './sections/s3-sombras.js';
import S4 from './sections/s4-strings.js';
import S5 from './sections/s5-cables.js';
import S6 from './sections/s6-esquema.js';

const SECTIONS = [S0, S1, S2, S3, S4, S5, S6];
const FOOT = tr('Instalaciones eléctricas · Fotovoltaica conectada a red');
document.title = tr(document.title);
const FIG = { split: [900, 640], wide: [1500, 560] };
const esc = s => String(s).replace(/&(?![a-z#0-9]+;)/gi, '&amp;');
if (window.katex) { const render = katex.renderToString; katex.renderToString = (s, o = {}) => render(s, { throwOnError: false, ...o }); }
const tex = (src, display = false, output = 'htmlAndMathml') => window.katex ? katex.renderToString(trTex(src), { displayMode: display, throwOnError: false, output }) : src;
// **negrita**, _cursiva_, $mates en línea$ y $$mates en bloque$$ (LaTeX con KaTeX)
export const md = (s, out) => String(tr(s)).split(/(\$\$[^$]+\$\$|\$[^$]+\$)/).map(seg =>
  seg.startsWith('$$') ? tex(seg.slice(2, -2), true, out)
  : seg.length > 2 && seg.startsWith('$') && seg.endsWith('$') ? tex(seg.slice(1, -1), false, out)
  : esc(seg).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|\W)_([^_]+)_(?=\W|$)/g, '$1<i>$2</i>')).join('');
// fórmulas $…$ y $$…$$ dentro del HTML libre de las diapositivas de texto
const mathIn = h => h.replace(/\$\$([^$]+)\$\$/g, (_, m) => tex(m, true)).replace(/\$([^$]+)\$/g, (_, m) => tex(m));
// traduce el HTML libre: cada celda, párrafo o etiqueta se busca entera (con sus <b>, <sub>…)
function trHtml(h) {
  const d = document.createElement('div'); d.innerHTML = h;
  d.querySelectorAll('td, th, p, h4, .chk > span, .row > span, button, .th-sub, span.muted').forEach(n => {
    if (n.querySelector('td, th, p, button, .th-sub, span.muted')) return;
    const k = n.innerHTML.trim();
    if (k && !k.includes('$')) { const t = tr(k); if (t !== k) n.innerHTML = t; }
  });
  return d.innerHTML;
}
// selector de idioma (portada) y tecla L para cambiar
const langPicker = () => `<div class="langs">${LANGS.map(l => `<a href="?lang=${l}" class="${l === LANG ? 'on' : ''}" data-lang="${l}">${l.toUpperCase()}</a>`).join('')}<a class="home" href="../">MEP Knowledge Base</a></div>`;
document.addEventListener('click', e => { const a = e.target.closest('.langs a[data-lang]'); if (a) { e.preventDefault(); setLang(a.dataset.lang); } });
document.addEventListener('keydown', e => { if (e.key === 'l' || e.key === 'L') setLang(LANGS[(LANGS.indexOf(LANG) + 1) % LANGS.length]); });
const stepOf = s => typeof s === 'string' ? { say: s } : s;

function fragment(node, i, extra) {
  if (i < 1) return;
  node.classList.add('fragment');
  if (extra) extra.split(' ').forEach(c => node.classList.add(c));
  node.setAttribute('data-fragment-index', i - 1);
}

function makeFig(holder, layout, spec) {
  const [W, H] = FIG[layout] ?? FIG.split;
  const svg = el(holder, 'svg', { viewBox: `0 0 ${W} ${H}`, class: 'fig-svg' });
  el(svg, 'defs');
  const groups = new Map();
  const F = {
    svg, W, H, C,
    at(i = 0, cls) {
      const key = i + '|' + (cls || '');
      if (!groups.has(key)) { const g = el(svg, 'g', { 'data-step': i }); fragment(g, i, cls); groups.set(key, g); }
      return groups.get(key);
    },
    // HTML dentro del dibujo, que aparece en el paso i: una caja en (x, y), w × hh
    html(i, x, y, w, hh, inner, cls = '') {
      const fo = el(F.at(i), 'foreignObject', { x, y, width: w, height: hh });
      const d = document.createElement('div'); d.className = 'fo ' + cls; d.innerHTML = inner; fo.appendChild(d);
      return d;
    },
    // una fórmula LaTeX con su lista "donde": where = [['I_b', 'intensidad de empleo, A'], ...]
    formula(i, x, y, w, latex, where = [], hh = 420) {
      const list = where.length ? `<div class="where"><em>${tr('donde')}</em>${where.map(([sym, txt]) => `<div>${tex(sym)}<span>${md(txt)}</span></div>`).join('')}</div>` : '';
      return F.html(i, x, y, w, hh, `<div class="eq">${tex(latex, true)}</div>${list}`, 'fo-formula');
    },
    // tabla de símbolos de una fórmula: rows = [['L', 'qué es', 'de dónde sale', color?], ...]
    symbols(i, x, y, w, rows, rowH = 38) {
      const th = `<tr style="height:${rowH}px"><th></th><th>${md('Qué es')}</th><th>${md('De dónde sale')}</th></tr>`;
      const body = rows.map(([s, a, b, col]) => `<tr style="height:${rowH}px"><td class="sym" style="color:${col || 'inherit'}">${tex(s)}</td><td>${md(a)}</td><td class="src">${md(b)}</td></tr>`).join('');
      return F.html(i, x, y, w, 12 + (rows.length + 1) * rowH, `<table>${th}${body}</table>`, 'fo-states fo-sym');
    },
    // una tabla con cabecera azul UPC: head = ['', 'col', ...], rows = [[...], ...]
    table(i, x, y, head, rows, w = 440, rowH = 33, fixed = false) {
      const tr = `<tr style="height:${rowH}px">`;
      const th = `${tr}${head.map(h => `<th>${md(h)}</th>`).join('')}</tr>`;
      const body = rows.map(r => `${tr}${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('');
      return F.html(i, x, y, w, 12 + (rows.length + 1) * rowH, `<table${fixed ? ' style="table-layout:fixed"' : ''}>${th}${body}</table>`, 'fo-states');
    },
  };
  spec.fig(F);
  return F;
}

function sayList(holder, steps, layout) {
  const box = document.createElement('div');
  box.className = 'says ' + layout;
  steps.map(stepOf).forEach((s, i) => {
    const p = document.createElement('p');
    p.className = 'say s' + i;
    p.innerHTML = `<span class="full">${md(s.say)}</span>`;
    fragment(p, i);
    box.appendChild(p);
  });
  holder.appendChild(box);
}

function build(spec, sec) {
  const layout = spec.layout ?? 'split';
  const s = document.createElement('section');
  s.className = 'L-' + layout;
  if (spec.id) s.id = spec.id;
  const blue = layout === 'title' || layout === 'section';
  if (blue) s.setAttribute('data-background-color', '#016AB4');
  const logo = document.createElement('img');
  logo.className = 'upc-logo'; logo.alt = 'Universitat Politècnica de Catalunya · BarcelonaTech';
  logo.src = blue ? 'assets/upc-white.png' : 'assets/upc-blue.png';
  s.appendChild(logo);
  const head = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; s.appendChild(d); return d; };

  if (layout === 'title') {
    head('t-kicker', spec.kicker ? md(spec.kicker) : esc(FOOT));
    head('t-title', md(spec.title));
    if (spec.sub) head('t-sub', md(spec.sub));
    if (spec.html) head('t-html', tr(spec.html) + langPicker());
  } else if (layout === 'section') {
    head('sec-n', String(sec.n));
    head('sec-title', md(spec.title));
    if (spec.sub) head('sec-sub', md(spec.sub));
  } else {
    head('kicker', spec.kicker ? md(spec.kicker) : `${sec.n} · ${esc(tr(sec.name))}`);
    head('title', md(spec.title));
    if (spec.fig) makeFig(head('fig', ''), layout, spec);
    if (spec.html) head('body', mathIn(trHtml(spec.html))).querySelectorAll('[data-step]').forEach(n => fragment(n, +n.dataset.step, n.dataset.cls));
    if (spec.steps?.length) sayList(s, spec.steps, layout);
    head('foot', `<span>${FOOT}</span><span>${md(spec.cite ?? '')}</span>`);
  }
  const notes = [spec.notes && md(spec.notes, 'mathml'), ...(spec.steps ?? []).map(stepOf).map((x, i) => `${i}. ${md(x.say, 'mathml')}`)].filter(Boolean);
  if (notes.length) { const a = document.createElement('aside'); a.className = 'notes'; a.innerHTML = notes.map(n => `<p>${n}</p>`).join(''); s.appendChild(a); }
  return s;
}

// Clase de prácticas: 15 diapositivas, sin portadillas de sección. Las demás siguen en las secciones
// por si hacen falta; para recuperarlas, añadir su título aquí.
const KEEP = [
  'Seis preguntas, en este orden', 'El caso: un bloque de viviendas en Barcelona', 'En nuestro edificio: 7 kW como mínimo',
  'El módulo se inclina para mirar al sol de frente', 'Sombra entre filas: la distancia mínima', 'Diodos de bypass: el módulo son tres zonas',
  'Ficha del módulo: qué tabla, qué columna, qué número', 'Ficha del inversor: límites duros y límites que recortan',
  'Cuántos módulos caben en un string', 'Tres maneras de repartir los módulos',
  'Nuestros dos strings: el cálculo pide 4 mm²; ponemos 6', 'Cable de alterna: la corriente sale de la ficha',
  'El esquema unifilar, pieza a pieza', 'Ahora vosotros',
];
const root = document.querySelector('.reveal .slides');
const lives = [];
for (const sec of SECTIONS) {
  for (const spec of sec.slides.filter(x => x.layout === 'title' || KEEP.includes(x.title))) {
    let node;
    try { node = build(spec, sec); }
    catch (e) { console.error('slide failed:', spec.title, e); node = build({ title: spec.title, html: `<p class="err">Esta diapositiva no se ha podido dibujar: ${e.message}</p>` }, sec); }
    root.appendChild(node);
    if (spec.live) lives.push([spec, node]);
  }
}

Reveal.initialize({
  width: 1600, height: 900, margin: 0.02, center: false, hash: true, slideNumber: 'c/t',
  transition: 'fade', transitionSpeed: 'fast', backgroundTransition: 'none',
  pdfSeparateFragments: true, plugins: [RevealNotes],
}).then(() => {
  for (const [spec, node] of lives) { try { spec.live(node); } catch (e) { console.error('live slide failed:', spec.title, e); } }
  document.documentElement.dataset.ready = '1';
});
// ?dump=1: deja en el DOM la lista de textos sin traducir (para generar i18n con un navegador sin cabeza)
if (new URLSearchParams(location.search).has('dump')) { const pre = document.createElement('pre'); pre.id = 'dump'; pre.textContent = JSON.stringify([...window.__i18n.missing]); document.body.appendChild(pre); }
