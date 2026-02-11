# Repository Guidelines

## Project Structure & Module Organization
- `src/pages` holds route entry points (`.astro`, `.md`, `.mdx`).
- `src/components` contains shared UI and widget components.
- `src/layouts` defines page and markdown layouts.
- `src/content` stores blog content and content config.
- `src/assets` holds images, styles, and other bundled assets.
- `public` contains static files served as-is (e.g., robots.txt).
- Site configuration lives in `src/config.yaml` and navigation in `src/navigation.js`.

## Build, Test, and Development Commands
- `npm install`: install dependencies.
- `npm run dev`: start Astro dev server (local preview).
- `npm run build`: build production output to `dist/`.
- `npm run preview`: serve the production build locally.
- `npm run format`: run Prettier across the repo.
- `npm run lint:eslint`: run ESLint for `.js`, `.ts`, `.astro`.

## Coding Style & Naming Conventions
- Follow Prettier defaults and the Astro Prettier plugin (run `npm run format`).
- ESLint is the primary lint gate (`npm run lint:eslint`).
- Indentation is managed by Prettier (do not hand-tune formatting).
- Components use PascalCase filenames (see `src/components`).
- Content files use kebab-case slugs under `src/content` (example: `guide-to-getting-started.md`).

## Testing Guidelines
- No dedicated test framework is currently configured.
- Validate changes with `npm run lint:eslint` and a local `npm run dev` or `npm run preview` pass.

## Commit & Pull Request Guidelines
- Recent commits use short, descriptive sentences, sometimes with Conventional-style tags like `(chore):` or `(bug):`. Follow that pattern when applicable.
- Keep commits focused on a single change area (content, styling, config, or feature).
- PRs should include a clear summary, list of major changes, and screenshots for UI/content updates.
- Link relevant issues or notes when modifying content structure or publishing new posts.

## Configuration & Content Tips
- Update site metadata and blog settings in `src/config.yaml`.
- Add new posts in `src/content/post` and ensure frontmatter dates are accurate.
- For static assets that do not need processing, place them in `public`.
