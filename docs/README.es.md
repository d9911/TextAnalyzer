# TextAnalyzer

<img src="../src/img/icon-192x192.png" alt="TextAnalyzer" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=f7df1e)
![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a6e36e?logo=webgl&logoColor=white)
![Motion anime.js 5](https://img.shields.io/badge/Motion-anime.js_5-ff4b4b)
![npm packages 0](https://img.shields.io/badge/npm_packages-0-55a88b?logo=npm&logoColor=white)
![Build none](https://img.shields.io/badge/Build-none-55a88b)
![Languages EN, ES, RU](https://img.shields.io/badge/Languages-EN%2C_ES%2C_RU-7cc4ff)
![Themes dark, light, system](https://img.shields.io/badge/Themes-dark%2C_light%2C_system-c6a4ff)
![Your text stays in the browser](https://img.shields.io/badge/Your_text-stays_in_the_browser-a6e36e)
[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

Cuenta palabras, caracteres y frases mientras escribes y dibuja el ritmo del texto.

Las letras detrás de la página son tu propio texto: la luz corre sobre ellas y cada tecla envía una onda desde el cursor.

**Sitio:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![Las palabras escritas llenan el fondo, un texto de ejemplo crece en barras y una barra selecciona su palabra](demo.gif)

## Funciones

- Cuenta palabras, caracteres con y sin espacios, líneas, párrafos, frases y longitud media de las palabras mientras escribes.
- Dibuja el ritmo del texto: una barra por palabra y un color nuevo por frase. Al pulsar una barra se selecciona la palabra en el texto; el gráfico también funciona con el teclado.
- Coloca el texto en un marco de medición: una marca de la regla superior es un carácter y dos indicadores siguen al cursor.
- Convierte el texto en un fondo vivo: una celda es un carácter, los colores alternan por frase y las letras frecuentes brillan más.
- Funciona en inglés, español y ruso, con tema oscuro, claro y del sistema, y recuerda la elección.
- Procesa el texto en el navegador y no lo envía a ninguna parte.
- Se queda quieto y lo muestra todo de una vez si el sistema pide reducir el movimiento.

## Capturas

| Tres idiomas, dos temas |
| --- |
| ![Tres idiomas, dos temas](screenshot.png) |

| Inglés, oscuro | Ruso, claro | Español, ritmo y cifras |
| --- | --- | --- |
| ![Móvil: Inglés, oscuro](phone-1.png) | ![Móvil: Ruso, claro](phone-2.png) | ![Móvil: Español, ritmo y cifras](phone-3.png) |

## Tecnologías

Sin framework, sin compilación, **0 paquetes npm**: el navegador carga los mismos archivos que ves en el repositorio. La única biblioteca, anime.js, está junto al código.

```mermaid
flowchart LR
  text["Tu texto"] --> rules{{"Reglas sin navegador"}}
  rules --> figures["Cifras"]
  rules --> bars["Barras de palabras"]
  rules --> field["Campo de letras"]
  cursor["Cursor del texto"] --> marks["Marcas en las reglas"]
  cursor --> wave["Onda de luz"]
  wave --> field
  bars -. "pulsar una barra" .-> text
```

Todo en la página crece de un solo texto. Las reglas de `domain` no saben nada de la página, así que Node.js las prueba directamente.

### De qué está hecho

| Tecnología | Qué hace aquí | Código |
| --- | --- | --- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a6e36e?logo=webgl&logoColor=white) | Dibuja el fondo: cada letra se escribe una vez en un pequeño atlas y luego un solo shader ilumina miles de celdas. Como máximo 24 fotogramas por segundo, menos píxeles en un dispositivo lento y parada total en una pestaña oculta. | [letter-field.js](../src/features/letters/ui/letter-field.js) |
| ![Canvas 2D rhythm chart](https://img.shields.io/badge/Canvas_2D-rhythm_chart-55a88b?logo=html5&logoColor=white) | Dibuja una barra por palabra y une las vecinas cuando hay más palabras de las que caben en la pantalla. | [rhythm-view.js](../src/features/rhythm/ui/rhythm-view.js) |
| ![CSS 1ch ruler](https://img.shields.io/badge/CSS-1ch_ruler-663399?logo=css&logoColor=white) | La unidad `ch` es el ancho de un carácter, así que la regla mide el texto de verdad y no necesita imágenes. | [stage.css](../src/features/stage/ui/stage.css) |
| ![Selection API cursor marks](https://img.shields.io/badge/Selection_API-cursor_marks-6b7280) | Encuentra el cursor del texto y mueve sus marcas por las dos reglas. | [stage.js](../src/features/stage/ui/stage.js) |
| ![anime.js 5.1.0](https://img.shields.io/badge/anime.js-5.1.0-ff4b4b) | Hace crecer las barras, anima las cifras y dibuja el marco una vez. Sin ella la página muestra directamente el resultado. | [motion.js](../src/shared/motion.js) |
| ![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES_modules-f7df1e?logo=javascript&logoColor=f7df1e) | Las funciones no se conocen entre sí; un solo archivo las conecta. | [main.js](../src/app/main.js) |
| ![Unicode whole characters](https://img.shields.io/badge/Unicode-whole_characters-5a7bd8) | Para el fondo un emoji es un carácter, no dos mitades. | [letters.js](../src/features/letters/domain/letters.js) |
| ![Web Storage language, theme](https://img.shields.io/badge/Web_Storage-language%2C_theme-7cc4ff) | Recuerda el idioma y el tema solo en este navegador. | [i18n-manager.js](../src/features/language/i18n-manager.js) |
| ![Variable fonts Geologica, JetBrains Mono](https://img.shields.io/badge/Variable_fonts-Geologica%2C_JetBrains_Mono-4285f4?logo=googlefonts&logoColor=white) | La interfaz y el texto medido tienen cada uno su fuente; ambas incluyen latín y cirílico. | [fonts.css](../src/fonts/fonts.css) |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | Comprueba la sintaxis, los enlaces a archivos y las pruebas en cada push. | [check.yml](../.github/workflows/check.yml) |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Sirve los archivos tal como son; no hay código de servidor. | [wrangler.jsonc](../wrangler.jsonc) |

### Qué mide el fondo

| Lo que ves | Lo que significa |
| --- | --- |
| Una celda | un carácter de tu texto |
| Un hueco oscuro | un espacio |
| Verde o turquesa | frases pares e impares, como en el gráfico |
| Una letra más brillante | aparece más a menudo en el texto |
| Un círculo que corre | acabas de escribir algo ahí |

Junto al contenido las letras se apagan para no estorbar la lectura.

### Cuánto pesa el sitio

![JavaScript propio 73,3 KB → 25,8 KB gzip](https://img.shields.io/badge/JavaScript_propio-73%2C3_KB_%E2%86%92_25%2C8_KB_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![anime.js 131,1 KB → 45,7 KB gzip](https://img.shields.io/badge/anime.js-131%2C1_KB_%E2%86%92_45%2C7_KB_gzip-ff4b4b)
![CSS 15,3 KB → 6,1 KB gzip](https://img.shields.io/badge/CSS-15%2C3_KB_%E2%86%92_6%2C1_KB_gzip-663399?logo=css&logoColor=white)
![Fuentes 131,5 KB](https://img.shields.io/badge/Fuentes-131%2C5_KB-4285f4?logo=googlefonts&logoColor=white)

Medido en los archivos del sitio el 23 de diciembre de 2026; cada archivo comprimido por separado con gzip.

## Ejecución local

La página está hecha de módulos ES, así que necesita un servidor HTTP; no se puede abrir el archivo directamente. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y enlaces a archivos locales
npm test        # pruebas de las reglas
```

Sin Node.js, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000).

## Estructura

```text
wrangler.jsonc      ajustes de publicación en Cloudflare
index.html          marcado y metadatos
src/                código de la aplicación
  app/              punto de entrada que conecta las funciones y estilos globales
  features/
    analyzer/       cifras: domain → ui
    rhythm/         gráfico de palabras: domain → ui
    letters/        fondo: domain → ui
    stage/          reglas alrededor del texto
    language/       menú de idiomas y traducciones
    theme/          temas claro, oscuro y del sistema
    design-prompt/  descripción del diseño
  shared/           movimiento, puntos de ruptura
  vendor/           anime.js 5.1.0 (MIT)
  fonts/            Geologica, JetBrains Mono (SIL OFL 1.1)
  img/              iconos
```

`docs/archive/` guarda notas antiguas y páginas de prueba que el sitio no usa; no se publica.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

El código usa la GNU General Public License v3 con condiciones adicionales del autor al final del archivo: publicar copias y el uso comercial requieren permiso por escrito. El texto completo está en [LICENSE](../LICENSE).

Las fuentes [Geologica](../src/fonts/geologica-LICENSE.txt) y [JetBrains Mono](../src/fonts/jetbrains-mono-LICENSE.txt) usan la SIL Open Font License 1.1; [anime.js](../src/vendor/anime-LICENSE.md) usa la licencia MIT.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Geologica OFL-1.1](https://img.shields.io/badge/Geologica-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/geologica-LICENSE.txt)
[![JetBrains Mono OFL-1.1](https://img.shields.io/badge/JetBrains_Mono-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/jetbrains-mono-LICENSE.txt)
[![anime.js MIT](https://img.shields.io/badge/anime.js-MIT-3da639?logo=opensourceinitiative&logoColor=white)](../src/vendor/anime-LICENSE.md)
