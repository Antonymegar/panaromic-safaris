## Build & Run Commands
- Dev Server: `npm run dev`
- Build Project: `npm run build`
- Production Start: `npm run start`
- Lint Code: `npm run lint`

## Project Architecture
- Framework: Next.js 16.x (App Router)
- UI Library: React 19.x (with React Compiler support enabled)
- Styling: Tailwind CSS v4 (PostCSS integrated)
- Folder Structure: Primary application routing resides in `app/` or `src/app/`.

## Code Style & Rules
- **Components**: Default to Server Components for performance. Use `"use client"` at the top of the file *only* when hooks (`useState`, `useEffect`) or browser-only features are needed.
- **Navigation**: Never use vanilla `<a>` tags for internal paths. Always import and use `Link` from `'next/link'`.
- **Media**: Never use standard `<img>` tags. Always utilize Next.js's optimized `<Image />` component from `'next/image'` with explicit `width`, `height`, and descriptive `alt` tags.
- **Styling**: Write classes using modern Tailwind CSS v4 utility tokens. 

## Asset & Link Guidelines
- **Local Assets**: Keep all static imagery inside the `/public` root folder. Reference them using absolute paths (e.g., `/images/beach-tour.webp`).
- **External Imagery**: If rendering image links from remote sources, ensure the domain is explicitly whitelisted inside `next.config.mjs` before passing to `<Image />`.
- **External Links**: Outbound links must use `target="_blank" rel="noopener noreferrer"` for security.
