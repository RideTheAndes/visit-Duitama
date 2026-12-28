// Revisión de la web y de la marca antes de cada PR. Sin dependencias: node tools/revisar.mjs
//
// 1. Los colores y letras de cada página de sitio/ son los de marca/tokens.css.
// 2. Los contrastes escritos en docs/IDENTIDAD.md son los reales.
// 3. Todo lo marcado «por confirmar» en la web está anotado en docs/DATOS.md.
// 4. Los enlaces internos existen, y también las rutas impresas en material del Gran Fondo.
// 5. Ni «VD» ni la marca de agosto se cuelan en la web; el archivo sigue fuera de los buscadores.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const leer = (ruta) => readFileSync(join(RAIZ, ruta), 'utf8');
const fallas = [];
const falla = (donde, que) => fallas.push(`${donde}: ${que}`);

function archivos(carpeta) {
  return readdirSync(join(RAIZ, carpeta)).flatMap((nombre) => {
    const ruta = join(carpeta, nombre);
    return statSync(join(RAIZ, ruta)).isDirectory() ? archivos(ruta) : [ruta];
  });
}

const web = archivos('sitio');
const texto = web.filter((ruta) => /\.(html|css|js|svg|webmanifest|txt|xml)$/.test(ruta));
const paginas = web.filter((ruta) => ruta.endsWith('.html'));

// 1. Tokens
const variables = (css) =>
  new Map([...css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;}]+)[;}]/g)].map(([, n, v]) => [n, v.trim()]));
const marca = variables(leer('marca/tokens.css'));
for (const ruta of paginas) {
  const raiz = /:root\s*\{([^}]*\})/.exec(leer(ruta));
  if (!raiz) continue;
  for (const [nombre, valor] of variables(raiz[1])) {
    if (marca.has(nombre) && marca.get(nombre) !== valor)
      falla(ruta, `${nombre} vale ${valor}; en marca/tokens.css es ${marca.get(nombre)}`);
  }
}

// 2. Contrastes
const luz = (hex) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((suma, c, i) => suma + c * [0.2126, 0.7152, 0.0722][i], 0);
const contraste = (a, b) => {
  const [clara, oscura] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (oscura + 0.05);
};
const filas = [
  ...leer('docs/IDENTIDAD.md').matchAll(/^\| `(#[0-9A-F]{6})` \| `(#[0-9A-F]{6})` \| ([\d,]+) \|/gm),
];
if (filas.length < 10) falla('docs/IDENTIDAD.md', 'no encuentro la tabla de contrastes');
for (const [, a, b, escrito] of filas) {
  const real = contraste(a, b).toFixed(2).replace('.', ',');
  if (real !== escrito) falla('docs/IDENTIDAD.md', `${a} sobre ${b} da ${real}, no ${escrito}`);
}

// 3. Por confirmar
const datos = leer('docs/DATOS.md');
for (const ruta of paginas) {
  for (const [, dato] of leer(ruta).matchAll(/class="pendiente"[^>]*>([^<]+)</g)) {
    if (dato === 'subrayado con puntos') continue; // la leyenda que explica la marca
    if (!datos.includes(`- ${dato.trim()}\n`))
      falla(ruta, `«${dato.trim()}» está por confirmar y no aparece en docs/DATOS.md`);
  }
}

// 4. Enlaces y rutas fijas
const existe = (url) => {
  const ruta = join(RAIZ, 'sitio', url.replace(/[?#].*$/, ''));
  if (!existsSync(ruta)) return false;
  return statSync(ruta).isDirectory() ? existsSync(join(ruta, 'index.html')) : true;
};
for (const ruta of ['/gfbm/', '/qr/', '/ig/', '/web/', '/kit/'])
  if (!existe(ruta)) falla('sitio', `falta ${ruta}, que está impresa o enlazada desde afuera`);
for (const ruta of paginas)
  for (const [, url] of leer(ruta).matchAll(/(?:href|src)="(\/[^/"][^"]*)"/g))
    if (!existe(url)) falla(ruta, `enlaza a ${url} y no existe`);

// 5. Marca vieja, abreviatura prohibida y archivo
const VIEJA = /#(?:eceee6|fafaf7|232c39|a8461f|7e3416|1f7a4d|166b41|5b6e4f|bb8b2e|3e6e8e)\b|Fraunces|Libre Franklin|Plex Mono/i;
for (const ruta of texto) {
  const contenido = leer(ruta);
  if (VIEJA.test(contenido)) falla(ruta, `usa la marca de agosto (${VIEJA.exec(contenido)[0]})`);
  if (/\bVD\b|\bvd[-_]|vduitama/.test(contenido)) falla(ruta, 'usa la abreviatura prohibida');
}
for (const ruta of archivos('archivo').filter((r) => r.endsWith('.html')))
  if (!/name="robots" content="noindex/.test(leer(ruta))) falla(ruta, 'está archivada y le falta noindex');

if (fallas.length) {
  console.error(`${fallas.length} por arreglar:\n` + fallas.map((f) => `  - ${f}`).join('\n'));
  process.exit(1);
}
console.log(
  `Todo en orden: ${paginas.length} páginas, ${filas.length} contrastes y ${relative(RAIZ, join(RAIZ, 'marca/tokens.css'))} al día.`,
);
