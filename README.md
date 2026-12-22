# ccates83.github.io

Source for the personal site of Connor Dos Santos Cates, a mobile engineer who builds with AI agents and writes about what he measures.

**Live site: https://ccates83.github.io**

| Page | What it holds |
|---|---|
| [`/`](https://ccates83.github.io) | Introduction, recent writing, selected work and career timeline |
| [`/writing`](https://ccates83.github.io/writing) | Index of posts, each linking to the full article on Medium |
| [`/resume`](https://ccates83.github.io/resume) | Résumé, printable to PDF from the browser |
| `/work/<slug>` | Project case studies |

## Stack

- **[Astro](https://astro.build) 7** with static output: one HTML file per route, no client-side router.
- **[GSAP](https://gsap.com) 3** (ScrollTrigger, SplitText) for scroll and entrance animation, with **[Lenis](https://lenis.darkroom.engineering)** for smooth scrolling on GSAP's ticker.
- **Cross-document View Transitions** for page transitions, so every navigation is a real page load.
- **GitHub Pages** for hosting, deployed by GitHub Actions.

## Running locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev       # start the dev server
npm run build     # build the static site into dist/
npm run preview   # serve the built site
```

## Project structure

| Path | Contents |
|---|---|
| `src/data/site.ts` | Name, bio, links, work history, education and skills |
| `src/content/posts/` | One Markdown file per post. Medium holds the full text; these files hold the title, summary and link |
| `src/content/projects/` | One Markdown file per project. Frontmatter drives the home page card; the body is the case study |
| `src/pages/` | Routes: home, writing, résumé, case studies and the 404 page |
| `src/components/` | Home page sections, navigation and footer |
| `src/layouts/Base.astro` | Shared page shell and metadata |
| `src/scripts/core.ts` | Shared motion: smooth scroll, cursor, loader and reveal animations |
| `src/styles/global.css` | Design tokens and page-transition styles |
| `design/mocks/` | Earlier design explorations, kept for reference |
| `archive/` | Case studies no longer shown on the site |

### Adding content

- **A post:** add a file to `src/content/posts/` with `number`, `title`, `summary` and `status`. A post with `status: published` also needs `date` and `url`.
- **A project:** add a file to `src/content/projects/` and choose a `theme` and `visual` in its frontmatter.

The full schema for both is in `src/content.config.ts`.

## Accessibility and motion

- Every animation respects `prefers-reduced-motion`. With reduced motion on, there is no smooth scrolling, loader or pinned section, and content renders in its final state.
- The loader plays once per browser session, on the home page only.
- The custom cursor appears only on devices with a fine pointer. Touch devices keep the native behaviour.

## Deployment

Pushing a `v*` tag (or dispatching the workflow for a tag) runs `.github/workflows/deploy.yml`, which builds that tag with `withastro/action` and publishes `dist/` to GitHub Pages. A merge to `main` does not deploy; it waits for the next release. The build renders the release version as `<meta name="version">`.

The build uses `build.format: 'file'`, so a route such as `/writing` is written as `writing.html` and served without a trailing slash.

## Contact

- Email: [cates.connor@gmail.com](mailto:cates.connor@gmail.com)
- LinkedIn: [linkedin.com/in/connorcates](https://linkedin.com/in/connorcates)
- Medium: [medium.com/@connorcates](https://medium.com/@connorcates)
