# Haikal Cannavaro — Portfolio

Personal portfolio of Haikal Cannavaro, a software engineering student at Telkom University. It shows selected work across web, mobile and AI, with a short story for each project.

**Live:** [portfolio-haikal.unlessrabbit.my.id](https://portfolio-haikal.unlessrabbit.my.id)

![Desktop home page with the 3D self-portrait](docs/screenshots/desktop.jpg)

![Mobile home page, project deck and toolbox](docs/screenshots/mobile.jpg)

## Highlights

- **Two compositions, not one stretched layout.** Desktop (769 px and up) and mobile each have their own design and components.
- **3D self-portrait** on desktop, built with react-three-fiber. It follows the cursor, can be dragged, and falls back to a still render when WebGL isn't available.
- **Selected Works as a book** on desktop, with a 3D page turn. On mobile it becomes a swipeable deck that opens each project story with a view transition.
- **Project stories** at `/blog/<project>` and a filterable collection at `/projects`.
- **Light and dark themes**, remembered between visits.
- **Respects reduced motion.** With `prefers-reduced-motion`, the splash screen, smooth scrolling and scroll-linked motion are switched off.

## Tech stack

[Next.js 15](https://nextjs.org) (App Router, statically rendered) · React 19 · TypeScript · CSS Modules · [Framer Motion](https://www.framer.com/motion/) · [three.js](https://threejs.org) with [react-three-fiber](https://r3f.docs.pmnd.rs) and drei · [Lenis](https://lenis.darkroom.engineering) · [Lucide](https://lucide.dev) icons

## Getting started

Requires Node.js 20 or newer.

```sh
git clone https://github.com/HaikalCannavaro/Portfolio-HaikalCannavaro.git
cd Portfolio-HaikalCannavaro
npm install
npm run dev
```

Then open http://localhost:3000.

| Script | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build. Also type-checks and lints, and fails on errors |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint only |
| `npm test` | Runs every script in `tests/` |

GitHub Actions runs `npm run build` and `npm test` on every push to `main` and on every pull request.

## Project structure

```
app/                  Routes: home page, /projects, /blog/<project>, fonts, global styles
components/
  desktop/            Desktop home page, navigation, 3D portrait, theme toggle
  mobile/             Mobile home page and project-story navigation
  work/               Project data (projects.ts) and the Selected Works book
  toolbox/            Tool cards and their particle morph
  brand/              Splash screen, HC monogram, glitch heading
  projects/           Shared navigation for /projects and the stories
hooks/                Media-query and scroll hooks
public/               Images, tool icons and the 3D model
tests/                Node scripts that guard routes, accessibility and layout details
docs/                 Design notes and screenshots
```

To add or edit a project, change `components/work/projects.ts`. The home page, `/projects` and the story links all read from it. Each story's page lives in `app/blog/<project>/page.tsx`.

## Design notes

How the main parts were designed and built:

- [Desktop redesign and 3D portrait](docs/DESKTOP-REDESIGN.md)
- [Mobile redesign](docs/MOBILE-REFACTOR.md)
- [Project pages and toolbox](docs/PROJECT-REDESIGN.md)
- [Selected Works book](docs/WORK-BOOK-PREVIEW.md)
- [Scroll scene transitions](docs/SCROLL-TRANSITIONS.md)
- [Folding desktop navigation](docs/FOLDING-NAVIGATION.md)
- [Theme and cursor interaction](docs/THEME-AND-CURSOR.md)

## Credits

- Fonts: Press Start 2P, Bricolage Grotesque, IBM Plex Mono and Syne, under the SIL Open Font License. The licences are next to the font files in `app/fonts/`.
- Tool icons: [Devicon](https://devicon.dev), MIT licence (`public/tool-icons/LICENSE.txt`).
