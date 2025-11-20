# HolyTechAI (HYT2) Copilot Instructions

## 🏗 Project Architecture
- **Type**: Static Website.
- **Core Stack**: HTML5, CSS3 (CSS Variables).
- **Current State**: Pure static files. No build process, bundler, or package manager is currently active (ignore `tsconfig.json` and `README.md` build steps as no `package.json` or `.ts` files exist).
- **Docker**: The `dockerfile` defines a **full Ubuntu desktop environment** (Xvfb, X11, VNC, Firefox, LibreOffice), not a standard web server. It appears designed for agentic computer use or remote desktop scenarios.

## 🎨 UI/UX & Theming
- **Theme**: "Dark Tech" / "Modern Ethical AI".
- **Color Palette** (defined in `style.css`):
  - Backgrounds: Dark (`#03060a`, `#0d1b2a`).
  - Accents: Cyan (`#00e5ff`) and Magenta (`#ff00ff`).
  - Typography: `Orbitron` (Headings), `Audiowide` (Logo), `Roboto` (Body).
- **Styling Strategy**:
  - Global styles are in `style.css`.
  - **Note**: `index.html` currently contains significant inline `<style>` blocks.
  - **Convention**: When adding new styles, prefer moving them to `style.css` to clean up HTML files, unless component-specific isolation is strictly necessary.

## 🛠 Development Workflow
- **Editing**: Edit HTML and CSS files directly.
- **Preview**: Open HTML files in a browser or use a simple local server (e.g., `python -m http.server` or VS Code Live Server).
- **Assets**: Images are stored in `images/`.

## 📦 Key Files
- `index.html`: Main landing page.
- `style.css`: Global theme definitions and utility classes.
- `dockerfile`: Heavy Ubuntu desktop environment configuration.
- `DigiGlitch.html`: "The DigiGLITCH Letters" content page.

## 🤖 AI Agent Guidelines
- **Code Generation**: Generate plain HTML/CSS. Do not suggest React/Vue/TypeScript unless explicitly asked to refactor.
- **Content Tone**: Professional, ethical, and faith-aligned. Focus on "Ethical AI" and "Digital Stewardship".
- **Docker**: If asked to modify the container, remember it is a GUI-capable desktop environment, not a headless server.
