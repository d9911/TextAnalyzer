# TextAnalyzer

<img src="src/img/icon-192x192.png" alt="TextAnalyzer icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

TextAnalyzer es un contador de texto para el navegador que actualiza las estadísticas mostradas mientras se introduce texto.

**En línea:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![Interfaz de TextAnalyzer](docs/screenshot.png)

## Funciones confirmadas

- Se actualiza en los eventos de entrada, pegado y liberación de tecla.
- Cuenta palabras; caracteres con y sin espacios; líneas; párrafos; oraciones; y longitud media de las palabras.
- Usa una región dinámica accesible para las estadísticas principales.
- Procesa el texto introducido con JavaScript en el navegador.

## Inicio local

Las traducciones se cargan con `fetch`; por ello, sirve el repositorio mediante HTTP:

```bash
python3 -m http.server 8000
```

Abre [http://localhost:8000](http://localhost:8000).

## Estructura

- `index.html` contiene la aplicación y su interfaz semántica.
- `src/script/analyzer/` calcula y muestra las estadísticas del texto.
- `src/script/core/` y `src/script/template/` gestionan la localización, los temas, la adaptación y la inicialización de la interfaz.
- `src/i18n/`, `src/style/` y `src/img/` contienen traducciones, estilos, iconos y el manifiesto.

## Internacionalización y temas

Las traducciones JSON en inglés, español y ruso se cargan desde `src/i18n/`; el idioma seleccionado se guarda en el almacenamiento local. El gestor de temas admite los modos claro, oscuro y del sistema, y conserva el modo elegido.

## Despliegue

`wrangler.jsonc` declara la aplicación `analyzer` y sirve recursos estáticos desde la raíz del repositorio (`.`).

## Tecnología

HTML estático, CSS y JavaScript de navegador; no hay manifiesto de paquetes en la raíz del repositorio.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Lee los términos completos en [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
