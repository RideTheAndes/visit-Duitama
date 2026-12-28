# visit-Duitama · web y marca de Visit Duitama

Repo **público** de Sergio Contreras. Habla en español, tutea y sé corto. Aquí viven la web de
visitduitama.com y la identidad que comparten los tres repos (`visit-Duitama`, `visit-duitama-game`,
`visit-duitama-race`).

## Qué hay

| Ruta | Qué es |
|---|---|
| `sitio/` | **Lo único que se publica.** HTML, CSS y JS sin build |
| `marca/tokens.css` | Colores y letras. Fuente única |
| `docs/IDENTIDAD.md` | Cómo se usa la marca, contrastes y merchandising |
| `docs/PRODUCTO.md` | Qué hace hoy Visit Duitama y qué va a vender |
| `docs/DATOS.md` | Datos con fuente y datos por confirmar |
| `docs/PILOTO-GFBM-2026.md` | La guía del Gran Fondo: decisiones y fuentes |
| `docs/investigacion/` | Estudios. No son plan ni promesa |
| `archivo/` | Los borradores y la marca de agosto. No se usan ni se publican |

## Cómo se publica

- Un cambio en `sitio/` que llega a `main` sale solo a visitduitama.com (GitHub Pages,
  `.github/workflows/pages.yml`). El dominio está en Cloudflare.
- Netlify no es la web: `visitduitama.netlify.app` solo redirige al dominio, y sirve para la **vista previa** de
  cada PR (`netlify.toml`).
- Siempre rama y PR. Nunca directo a `main`. Sergio mira la vista previa y mezcla.
- Antes de cada PR: `node tools/revisar.mjs`.
- **No se rompen** `/gfbm/`, `/qr/`, `/ig/`, `/web/` ni `/kit/`: están impresas o enlazadas desde el sitio del Gran Fondo.
- Si cambia algo grande en `/gfbm/`, se sube `VERSION` en `sitio/gfbm/sw.js`.

## Reglas

1. **Una sola marca**: azul ultramar y maíz. Si un color no está en `marca/tokens.css`, no va.
2. **Hoy orienta; después también vende**, con el merchandising como línea importante. No escribas que «no vende»,
   y no publiques precios ni botones de compra hasta que haya producto.
3. **Nada inventado**: ni horarios, ni precios, ni distancias, ni citas, ni testimonios. Sin fuente va marcado
   «por confirmar» y anotado en `docs/DATOS.md`.
4. **Inglés primero.** Visit Duitama quiere ser pionera del turismo en inglés en la región (Sergio, 27 dic 2026). El
   español es la segunda versión. La guía del Gran Fondo salió en español para los acompañantes, y así se queda. Los
   nombres de lugares y comidas van siempre en español.
5. Nunca la abreviatura «VD» ni el prefijo `vd-`.
6. El repo es público: nada de contraseñas, llaves, teléfonos personales, cédulas ni datos de corredores.
7. Marcas, logos, fotos y personas de otros, solo con permiso.
