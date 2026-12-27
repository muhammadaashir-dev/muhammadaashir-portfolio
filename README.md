# Muhammad Aashir — Personal Portfolio

A premium, 3D-animated single-page portfolio for **Muhammad Aashir** — Web Developer, Computer Science student at The Islamia University of Bahawalpur (IUB), CFO at NovaroX Digital Company, and aspiring AI Engineer. The design uses a black (`#080808`), white (`#FFFFFF`) and deep-orange palette: `#C2410C` primary, `#9A3412` deep, `#B45309` dark amber and `#FFF0DC` cream, with `#D4581C` ember accents.

**Live sections:** Hero · About · Skills · Experience · Projects · Career Vision · Contact · Footer

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 (`@theme` tokens) + custom CSS design system |
| 3D | Three.js, React Three Fiber (custom GLSL orb shader) |
| Animation | Framer Motion, GSAP + ScrollTrigger |
| Icons | Lucide React + custom brand SVGs |
| Fonts | Self-hosted Syne, Manrope, JetBrains Mono (Fontsource) |

## Getting Started

Requirements: Node.js 20.19+ (built and tested on Node 26).

```bash
npm install
npm run dev      # local dev server → http://127.0.0.1:5173
npm run build    # production build → dist/
npm run preview  # preview the build → http://127.0.0.1:4173
npm run lint     # ESLint
```

## Project Structure

```
├─ public/
│  ├─ favicon.svg                 # "MA" monogram favicon
│  ├─ site.webmanifest
│  ├─ robots.txt
│  └─ images/
│     ├─ profile.png              # Cleaned transparent PNG cutout (hero + About 3D card)
│     ├─ avatar.jpg               # Header logo avatar (square crop of the portrait headshot)
│     ├─ profile.jpg              # Earlier JPG portrait (no longer referenced)
│     ├─ og-cover.jpg             # 1200×630 social share image
│     └─ project-placeholder.svg  # Fallback cover for future project entries
├─ src/
│  ├─ animations/useSiteAnimations.js   # GSAP scroll reveals, parallax, timeline draw
│  ├─ components/
│  │  ├─ layout/                  # Navbar, Footer
│  │  ├─ three/                   # ProjectOrbScene, VisionScene, GlowOrb (lazy-loaded WebGL)
│  │  └─ ui/                      # ProfileFrame, AboutPortrait3D, TiltCard, SocialLinks, Marquee, Cursor, SectionHeading, …
│  ├─ data/portfolio.js           # ← Single source of truth for all content
│  ├─ hooks/                      # useEnvironment (reduced motion, in-view, lazy 3D), useActiveSection
│  ├─ sections/                   # Hero, About, Skills, Experience, Projects, Goals, Contact
│  ├─ styles/index.css            # Design tokens, components, responsive + reduced-motion rules
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html                     # SEO meta, Open Graph, Twitter card, JSON-LD Person schema
├─ vite.config.js
└─ eslint.config.js
```

## Editing Content

All text lives in [`src/data/portfolio.js`](src/data/portfolio.js):

- **Profile, links, headline, description** → `profile`
- **About paragraphs** → `aboutParagraphs`
- **Education details** → `profile.university` (shown once, in the About section)
- **Skills groups** → `skillGroups`
- **Experience entries** → `experienceItems`
- **Career focus areas** → `goals`
- **Contact rows** → `contactLinks`

### Adding Projects

The Projects section intentionally shows a curated "showcase in progress" state while `projects` is empty — no placeholder case studies or fake links. To publish real work, add entries to `projects`:

```js
export const projects = [
  {
    title: 'Project Name',
    description: 'One or two sentences about what it does and the problem it solves.',
    tags: ['React', 'JavaScript'],
    image: '/images/projects/project-name.jpg', // optional; falls back to project-placeholder.svg
    liveUrl: 'https://example.com',              // optional
    repoUrl: 'https://github.com/…',             // optional
    year: '2026',                                // optional
  },
]
```

The showcase replaces the empty state automatically. Put project images in `public/images/projects/`.

## Notes

- **Hero portrait stage:** The transparent PNG (`public/images/profile.png`, 1086×1448) is shown directly on the hero — no frame, card, circle, or cover. It sits on a layered cinematic portrait stage (`src/components/ui/ProfileFrame.jsx`): a `perspective: 1400px` 3D scene where moving the mouse over the hero (mouse pointers only, ignored once the hero is scrolled past) drives spring-smoothed `rotateX`/`rotateY` tilt on the figure (±4° / ±6.5°) while the layers behind it drift in the opposite direction — a breathing orange aura, a slow 70 s dashed orbit ring with a glowing satellite dot, a pointer-following backlight spotlight (`mix-blend-mode: screen`) and a soft orange rim glow masked to the silhouette. Four glowing dust particles sit at `translateZ` 34–94 px for true parallax depth, and CSS keyframes add an 8 s float, the aura breath and a pulsing ground shadow. A bottom gradient mask dissolves the lower crop into the dark hero background, and each layer fades/rises in on a staggered curve on load. It is pure CSS 3D + Framer Motion transforms (no WebGL), and everything rests in a static composition under `prefers-reduced-motion`. To swap the photo, replace `public/images/profile.png` and update `profile.photo` in `src/data/portfolio.js` if the filename changes; keep it a transparent PNG with the same aspect ratio for the best fit.
- **About 3D scene:** `src/components/ui/AboutPortrait3D.jsx` renders an interactive 3D portrait card on a black/orange stage: pointer-driven tilt and parallax (Framer Motion springs), a slowly spinning dashed orbit ring with a glowing satellite dot, floating motion, a hover glare, a "Web Developer" status badge and a "CFO at NovaroX Digital Company / Since January 2026" glass chip lifted in front of the card. It is pure CSS 3D + Framer Motion (no WebGL canvas), so it costs no GPU frames; the five social icons sit directly below it. All motion is disabled under `prefers-reduced-motion`.
- **Phone number:** The brief listed two variants (`03286883475` and `0386883475`). The site standardises on **0328 6883475** (`tel:+923286883475`).
- **Contact form:** Fully client-side validated (inline errors, `aria-invalid`, focus management), then opens the visitor's mail app with a pre-filled draft addressed to `aashirdev235@gmail.com`. Nothing is stored or sent to a third-party service. To switch to a form backend later, replace the `mailto` handoff in `src/sections/Contact.jsx`.
- **Header logo:** The rounded-square badge in the header shows a square crop of Muhammad Aashir's headshot (`public/images/avatar.jpg`, 256×256) in place of the "MA" monogram, keeping the small orange status dot and hover tilt. The footer brand mark uses "MA".
- **Footer:** The footer content sits in a centered container (`max-width: 70rem` / 1120 px, via `.footer-shell`, unchanged in width) and is content-driven in height (~298 px on desktop, ~520 px on tablet, ~522–556 px on phones). Three zones sit across the top: personal information ("MA" brand link + "Muhammad Aashir", with Web Developer, Computer Science Student and CFO at NovaroX Digital Company), Quick Links (Home, About, Skills, Experience, Projects, Contact — each once), and Social Media (five circular icons). A separated bottom bar holds "© 2026 Muhammad Aashir. All Rights Reserved." on the left and the "Powered by NovaroX Digital Company" credit on the right. The company name in the credit is a link that opens `https://www.novaroxdigital.com/` in a new tab (`target="_blank" rel="noopener noreferrer"`); the `www.novaroxdigital.com` URL pill is hidden by default and slides/fades in to the left of the credit on hover or keyboard focus (on hover-capable devices) and just above it on narrower screens, without shifting the layout (the pill is absolutely positioned). On touch devices a tap opens the company site directly. Layout: 3 columns ≥900 px, 2 columns with the identity block spanning the full row at 600–899 px, and a single column below 600 px (Quick Links switch to a 3-column grid, or 2 columns below 390 px).
- **Design language:** Single dark theme — black surfaces (`#080808`, panels `#0e0e0e`–`#161616`), white and neutral gray type, and `#C2410C` (`--color-brand-orange`, with `#D4581C` `--color-brand-ember` and `#FFF0DC` `--color-brand-cream` tokens; `#9A3412` deep orange and `#B45309` dark amber in gradients and 3D) reserved for headline highlights, active navigation, primary actions and small accents. Syne display type, Manrope body, JetBrains Mono labels, tilted panel cards (Skills, Experience), a CSS 3D cube, and a dark contact form card — with decorative grid overlays removed from the hero and section backgrounds.
- **3D scenes:** `ProjectOrbScene` (Projects) is a 360° orbital assembly — a dark metallic core with an orange wireframe shell, two tilted orbiting rings with satellites, a glowing halo sprite and deterministic dust particles. `VisionScene` (Career Vision) combines the custom GLSL `GlowOrb` shader (warm deep brown → amber → orange with a warm specular highlight) with a dotted sphere, three tilted synapse rings, an icosahedron wireframe and drifting particles, plus pointer parallax. The Skills cube, Experience orbit and About card are CSS 3D.
- **Honest content:** No CGPA, grades, skill percentages, internship dates, client names, responsibilities, projects, certifications, awards or statistics were invented. Every mention of the company uses the full official name **NovaroX Digital Company**.

## Performance, Accessibility & Motion

- **3D scenes are lazy:** `ProjectOrbScene` and `VisionScene` are code-split with `React.lazy` and only mount (via `IntersectionObserver`) shortly before they scroll into view. Off-screen canvases pause their render loop (`frameloop="never"`).
- **Reduced motion:** With `prefers-reduced-motion: reduce`, GSAP animations are skipped, Framer Motion is set to `reducedMotion="user"`, the hero portrait stage is static (no pointer tilt/parallax, float, aura breath, ring spin, spotlight drift or dust), the About card does not tilt/float/spin, and no WebGL canvases are created — a CSS fallback is shown instead.
- **WebGL safety:** Both scenes are wrapped in an error boundary; if WebGL is unavailable the CSS fallback remains visible.
- **Semantics & a11y:** Skip link, landmark sections with labels, single `h1`, labelled nav/menu (Escape to close, scroll lock), focus-visible styles, descriptive `alt` text, and `aria-live` form status.
- **SEO:** Full meta/OG/Twitter tags, JSON-LD `Person` schema, manifest, `robots.txt`, preloaded hero image.
- **Fonts:** Bundled locally via Fontsource — no external font requests.

### Deploying

After deploying to a domain, update the relative `og:image` / `twitter:image` URLs in `index.html` (and add a canonical URL) to absolute `https://your-domain/...` URLs so social platforms render the share card. `dist/` is a static bundle and can be hosted on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## Verification

`npm run lint` (ESLint, exit 0) and `npm run build` (Vite production build) pass. The site was exercised in headless Microsoft Edge via the DevTools protocol at 1440×900, 1366×768, 1024×768, 900×800, 820×1180, 768×1024, 600×900, 414×896, 390×844, 375×812, 360×740 and 320×568, plus a `prefers-reduced-motion` pass:

- 0 console errors / page errors at every tested viewport (the only console output is R3F's internal `THREE.Clock` deprecation warning); 0 broken images; every in-page anchor resolves to an existing section and no link is `href="#"`.
- No horizontal overflow at any tested width (320–1440); no uncontained element extends past the viewport.
- Theme is consistently black/white/orange: dark sections and panels, light text, `#C2410C` used only for highlights, active nav, primary actions and accents.
- Copy audit: every visible mention of the company uses "NovaroX Digital Company"; the CFO role reads "CFO at NovaroX Digital Company" in the hero role line, hero metric, About snapshot, About 3D chip, Experience orbit node, footer roles, navbar subtitle and mobile menu; no generic filler phrases remain.
- Hero: transparent PNG portrait intact, role line and metrics wrap cleanly (1 line ≥360 px, 3 lines at 320 px) with no overflow at 320–1440.
- About: 3D card, chip and five social icons stay inside the viewport at 320–1440; degree details appear once.
- Experience: career orbit renders; the long "CFO at NovaroX Digital Company" node stays inside the viewport at every width (it intentionally sits across the orbit ring edge, as on desktop).
- 3D scenes: `ProjectOrbScene` (Projects) and `VisionScene` (Career Vision) mount and render a WebGL canvas at 1366, 768, 414, 390, 360 and 320 wide, and pause off-screen; no scene errors.
- Footer: shell width is exactly 1120 px at 1440/1366 (unchanged) and fluid below. Measured height ~298 px at 1440/1366/1024/900 (3 columns), ~520 px at 820/768 (2 columns, identity spanning the row), ~476 px at 600, ~522 px at 414/390, ~556 px at 375/360/320. No overlapping blocks, no clipped text, social icons share one row and stay inside the footer at every width, and the copyright and credit never overlap. Quick Links switch from 2 columns to 3 below 600 px and to 2 below 390 px.
- Footer interactions: the URL pill is hidden at rest; it is visible on hover (screenshot-confirmed, no overlap with copyright or credit, inside the footer) and on keyboard focus (`opacity ≈ 1`, `visibility: visible`). A real mouse click at 1440 and an emulated touch tap at 390 both opened `https://www.novaroxdigital.com/` in a new tab. Clicking a footer Quick Link navigates to `#skills` (section top aligned under the header); tapping "About" in the mobile menu at 390 navigated to `#about` and closed the menu.
- Mobile menu (390×844): opens full-height, lists all six sections, direct email line, LinkedIn/GitHub buttons and the "Web Developer · CFO at NovaroX Digital Company" tagline.
- Reduced motion: 0 WebGL canvases created (CSS fallbacks shown for Projects and Career Vision), marquee animation set to `none`, custom cursor not rendered.
- Public assets match the theme: favicon, web manifest (`#080808`), project placeholder SVG, `index.html` meta/OG/JSON-LD/noscript.

The browser QA harness and screenshots used during development were temporary and are not shipped.
