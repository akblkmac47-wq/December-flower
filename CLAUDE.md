# CLAUDE.md - AI Assistant Guide for December-flower

## Project Overview

December-flower is a standalone animated flower garden web application built with vanilla HTML, CSS/SCSS, and JavaScript. It renders an interactive 3D scene of kokina (Christmas berry) flowers with blooming animations, swaying grass, particle effects, and background music. The UI text is in Turkish.

## Repository Structure

```
December-flower/
├── index.html       # Main page - full DOM structure for all animated elements (~546 lines)
├── style.scss       # SCSS source - all animations, layouts, 3D transforms (~1652 lines)
├── style.css        # Compiled CSS output (do not edit directly)
├── style.css.map    # CSS source map
├── main.js          # Audio autoplay handler (~37 lines)
├── ses.mp3          # Background music audio file
├── test.html        # Visual color test utility
└── README.md        # Minimal project description
```

This is a **flat directory project** - all source files live at the root level.

## Tech Stack

- **HTML5** - Semantic markup, no templating
- **SCSS** - Preprocessed CSS (compiled to `style.css`)
- **Vanilla JavaScript** - No frameworks or libraries
- **Zero external dependencies** - Everything is built from scratch

## Key Files

### `index.html`
- Contains the complete DOM tree for the animated scene
- 6 main flower components with kokina berry clusters, stems, and leaves
- Grass/foliage elements, particle lights, and background overlays
- Music CTA overlay (displayed until user clicks to start audio)
- References `style.css?v=18` and `main.js?v=2` with cache-busting query params

### `style.scss` (primary styling source)
- **BEM naming convention**: `.flower__line__leaf--1` (block__element--modifier)
- **SCSS features used**: variables, deep nesting, `@for` loops, `&` parent selectors
- **CSS custom properties**: `--dark-color`, `--fl-speed`, `--k-tilt` for animation control
- **20+ `@keyframes` animations**: bloom effects, sway, grow, particle float, light pulse
- **3D transforms**: `perspective`, `rotateX/Y/Z`, `translateZ` for depth effects
- **Animation staggering**: `@for` loops generate incremental `animation-delay` values

### `main.js`
- Handles browser autoplay restrictions for background music
- Starts muted, attempts autoplay, then prompts user on failure
- Removes the music CTA overlay once audio plays successfully
- Uses `async/await` with proper cleanup of event listeners

## Development Workflow

### No Build System
There is no `package.json`, bundler, or task runner. Development is manual:

1. **Edit SCSS** in `style.scss`
2. **Compile SCSS to CSS** using any Sass compiler (e.g., `sass style.scss style.css`)
3. **Edit HTML** directly in `index.html`
4. **Edit JS** directly in `main.js`
5. **Preview** by opening `index.html` in a browser

### Cache Busting
When updating CSS or JS, bump the version query parameter in `index.html`:
- `style.css?v=18` -> `style.css?v=19`
- `main.js?v=2` -> `main.js?v=3`

### No Tests / No CI
There are no automated tests, linters, or CI/CD pipelines configured.

## Code Conventions

### CSS/SCSS
- **BEM methodology** for class naming
- 2-space indentation
- Heavy use of SCSS nesting mirroring the HTML structure
- CSS custom properties for values that vary per flower instance
- `!important` used sparingly for override modifiers (e.g., `.flower--small`)
- Colors use hex values and `rgba()`/`hsl()` functions

### HTML
- 4-space indentation
- Sequential numbered modifier classes (e.g., `--1`, `--2`, ..., `--12`)
- Inline `style` attributes for per-instance positioning (flower placement)
- Turkish-language comments (e.g., `<!-- Arka plan müziği -->`)

### JavaScript
- Arrow functions preferred
- `async/await` for promise handling
- Event listeners with `{ once: true }` for one-shot interactions
- Console logs in Turkish (e.g., `"Play engellendi:"`)

## Important Notes for AI Assistants

- **Do not edit `style.css` directly** - it is compiled from `style.scss`. Always edit `style.scss` and recompile.
- **The `style.css.map` source map** links compiled CSS back to SCSS line numbers.
- **`ses.mp3`** is a binary audio file (~2MB) - do not attempt to read or modify it.
- **The `not-loaded` class on `<body>`** controls the initial hidden state; it is removed by `main.js` after a 1-second delay to trigger entry animations.
- **Flower instances are positioned with inline styles** in `index.html` - layout changes require editing HTML, not just CSS.
- **No package manager or dependency installation** is needed to work on this project.
