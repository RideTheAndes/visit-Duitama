# Identidad de Visit Duitama

**Esta es la única identidad vigente**, para la web, los juegos y el merchandising. Es la dirección
«Destino», que Sergio escogió el 3 de octubre de 2026 y que ya está publicada en visitduitama.com/gfbm/.

Reemplaza a la de agosto (Neblina, Teja, Verde Reserva, Fraunces, Libre Franklin, IBM Plex Mono), que
quedó en `archivo/landing-2026-08/` como historia. Los valores viven en `marca/tokens.css`.

## Color y para qué sirve cada uno

| Color | Valor | Trabajo |
|---|---|---|
| Ultramar | `#3341F0` | El color de Visit Duitama: fondos de marca, botones de acción, enlaces |
| Ultramar 700 | `#272CCF` | Ultramar para texto pequeño y para el botón presionado |
| Ultramar 100 | `#E6EDFF` | Fondo de la ficha de dato verificado y de los íconos |
| Maíz | `#FFC93C` | Acento sobre fondo oscuro o ultramar, y **botón de compra** |
| Tinta | `#12131A` | Texto y fondos oscuros |
| Apagado | `#4B4F63` | Texto secundario sobre claro |
| Rojo de aviso | `#ED1C24` | Avisos: vías cerradas, peligros, errores |

### Cinco roles que no se mezclan

1. **Hacer algo** (ver, buscar, jugar, llegar): píldora ultramar con texto blanco.
2. **Comprar** (una experiencia, un cupo o un producto): píldora **maíz** con texto tinta y el precio
   dentro o pegado al botón. Ningún otro botón es maíz. Hoy no hay ninguno: el rol queda listo para
   cuando arranque la venta.
3. **Dato verificado**: Hanken 700 en ultramar 700 sobre una ficha ultramar 100. Solo para datos con fuente.
4. **Dato por confirmar**: subrayado de puntos maíz y «· por confirmar» en `#8A6A00`.
5. **Aviso**: rojo, siempre con texto. Nunca de adorno.

El color nunca es la única señal: cada rol lleva también palabra, forma o ícono.

## Contraste medido

Mínimos WCAG 2.2 AA: 4,5:1 para texto y 3:1 para texto grande (24 px, o 18,7 px en negrita) y formas.
`node tools/revisar.mjs` recalcula esta tabla y falla si un número no cuadra.

| Encima | Fondo | Contraste | Uso |
|---|---|---|---|
| `#FFFFFF` | `#3341F0` | 6,66 | Texto de botón y de sección ultramar |
| `#FFFFFF` | `#272CCF` | 8,95 | Botón presionado |
| `#DFE3FF` | `#3341F0` | 5,25 | Texto secundario sobre ultramar |
| `#FFC93C` | `#3341F0` | 4,33 | **Solo texto grande.** El texto pequeño sobre ultramar va blanco |
| `#FFC93C` | `#12131A` | 12,06 | Acento y enlaces sobre oscuro |
| `#12131A` | `#FFC93C` | 12,06 | Botón de compra |
| `#12131A` | `#FFFFFF` | 18,52 | Texto |
| `#4B4F63` | `#FFFFFF` | 8,08 | Texto secundario |
| `#4B4F63` | `#F2F3F7` | 7,29 | Texto secundario sobre suave |
| `#272CCF` | `#E6EDFF` | 7,63 | Dato verificado |
| `#8A6A00` | `#FFFFFF` | 5,07 | «Por confirmar» |
| `#A3121A` | `#FDEDEE` | 6,97 | Texto de aviso |
| `#FFC93C` | `#FFFFFF` | 1,54 | **Prohibido** para texto, íconos y foco |
| `#3341F0` | `#12131A` | 2,78 | **Prohibido**: sobre oscuro se usa maíz o blanco |

**Foco de teclado:** anillo de 3 px, ultramar sobre claro y maíz sobre oscuro o ultramar.

> La página del piloto usa el anillo maíz en todas partes y tiene horas de 15 px en maíz sobre
> ultramar. Se corrige cuando esa página se convierta en la guía permanente.

## Letra

| Familia | Para qué |
|---|---|
| **Hanken Grotesk** 400 a 900 | Todo lo que se lee. Títulos 900, subtítulos y botones 800, datos 700 |
| **Ultra** | Solo el letrero «DUITAMA» y las cifras grandes. Nunca una frase |

Las cifras de Hanken Grotesk tienen todas el mismo ancho: sirven para horas, precios y marcadores sin
una letra monoespaciada aparte. La frase cálida, si hay una, va en Hanken itálica y apagado.

Las dos letras permiten uso comercial e impresión: Hanken Grotesk es OFL y Ultra es Apache 2.0 (repositorio
de Google Fonts, consultado el 27 dic 2026).

## Voz

**Inglés primero, español después** (Sergio, 27 dic 2026). Los nombres de lugares y comidas van en español en las dos
versiones: «Plaza de Mercado», «almojábana», «ruana». La primera vez se explican en pocas palabras.

## Piezas propias

- **visit·duitama**: Hanken 900 en minúsculas. El punto es la bandera de Duitama (mitad verde, cuarto
  negro y cuarto rojo).
- **Letrero DUITAMA**: Ultra, con la base en arco.
- **Almenas**: el remate de la torre del escudo como borde entre secciones.
- **Botones** en píldora, tarjetas con radio de 16 px.
- La abreviatura **«VD» no se usa nunca**: ni en textos, ni en archivos, ni en código.

## Merchandising

Es una línea importante del negocio (Sergio, 27 dic 2026), así que la identidad tiene que funcionar
impresa a una y dos tintas, sin degradados ni fotos:

| Prenda | Tinta | Pieza |
|---|---|---|
| Ultramar | Maíz | Letrero DUITAMA |
| Tinta (negra) | Maíz | Letrero DUITAMA o almenas |
| Blanca | Ultramar | Letrero DUITAMA o visit·duitama |
| Maíz | Tinta | Letrero DUITAMA |

**Por resolver antes de imprimir para la venta:** si el municipio pone condiciones para usar la bandera y
la torre del escudo en productos. Hasta tener esa respuesta, los productos van con el letrero y sin
bandera ni escudo. Tampoco llevan marcas ajenas (Giro, Mundial 95, UCI, equipos, empresas de transporte) ni
la cara o el nombre de una persona sin permiso firmado.

## En los juegos

Los dos juegos copian estos valores en su `docs/BRAND_TOKENS.md`. Cada uno conserva sus colores de juego
(vías, carros, peligro), que no son de marca y se rigen por contraste.

- Dato verificado: igual que aquí.
- «Jugar» y «Conducir» son acciones, no compras: van en ultramar.
- El naranja de peligro `#FF8F1F` significa «esto te saca del juego» y nada más. No se confunde con el maíz
  porque el maíz no se usa dentro de la vía.
