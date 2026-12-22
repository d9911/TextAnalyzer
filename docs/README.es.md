# TextAnalyzer

<img src="../src/img/icon-192x192.png" alt="TextAnalyzer" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Motion anime.js](https://img.shields.io/badge/Motion-anime.js%205-A6E36E)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

Cuenta palabras, caracteres y oraciones mientras escribes y dibuja el ritmo del texto.

**En línea:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![Un texto de ejemplo se convierte en barras; una barra selecciona su palabra](demo.gif)

## Funciones

- Cuenta palabras, caracteres con y sin espacios, líneas, párrafos, oraciones y la longitud media de las palabras mientras escribes.
- Dibuja el ritmo del texto: una barra por palabra y un color nuevo por oración. Al pulsar una barra se selecciona la palabra en el texto; el gráfico también se maneja con el teclado.
- Coloca el texto en un marco de medición: una marca de la regla superior es un carácter y dos señales siguen al cursor.
- Procesa el texto en el navegador y no lo envía a ningún sitio.
- Muestra todo de inmediato si el sistema pide reducir el movimiento.

## Ejecución local

Es un sitio estático de módulos ES, así que necesita un servidor HTTP; no funciona al abrir el archivo directamente. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y referencias a archivos locales
npm test        # pruebas de las reglas
```

Sin Node.js, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000).

## Estructura

```text
wrangler.jsonc   ajustes de despliegue en Cloudflare
index.html       marcado y metadatos
src/             código de la aplicación
  app/           punto de entrada que conecta las funciones y estilos globales
  features/
    analyzer/    cifras: domain → ui
    rhythm/      gráfico de palabras: domain → ui
    stage/       reglas alrededor del texto
    language/    menú de idiomas y traducciones
    theme/       temas claro, oscuro y del sistema
  shared/        animación, puntos de ruptura
  vendor/        anime.js 5.1.0 (MIT)
  fonts/         Geologica, JetBrains Mono (SIL OFL 1.1)
  img/           iconos
```

`domain` contiene reglas sin API del navegador y tiene pruebas. Las funciones no se importan entre sí; `src/app/main.js` las conecta. La página carga los módulos directamente, sin compilación.

`docs/archive/` guarda notas y páginas de prueba antiguas que el sitio no usa; no se publican.

## Tecnologías

HTML, CSS, JavaScript, Canvas API, Web Storage API y [anime.js](https://animejs.com/).

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Las condiciones completas están en [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
