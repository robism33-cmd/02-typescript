# AI Agent Instructions

## Purpose
This repository contains a small TypeScript + Vite sample app under `1-paskaita/typescript-intro`.

## Recommended workflow
- Open `1-paskaita/typescript-intro` as the active working folder when making changes.
- Install dependencies if needed:
  - `npm install`
- Run the local development server:
  - `npm run dev`
- Build for production / verify compile-time correctness:
  - `npm run build`
- Preview the production bundle:
  - `npm run preview`

## Live server guidance
- This project uses Vite as the development server. Prefer `npm run dev` over any external live-server tool.
- Vite provides hot module replacement and handles TypeScript module imports via `vite/client`.
- If the user specifically asks for a live-server setup, explain that Vite is already the appropriate live-reload server for this workspace.

## Key files
- `1-paskaita/typescript-intro/index.html` — HTML entry point
- `1-paskaita/typescript-intro/src/main.ts` — application bootstrap
- `1-paskaita/typescript-intro/src/counter.ts` — example TypeScript module
- `1-paskaita/typescript-intro/tsconfig.json` — TypeScript compiler settings
- `1-paskaita/typescript-intro/package.json` — scripts and dependencies

## Agent behavior
- Keep fixes local to the sample project unless the user instructs otherwise.
- Do not create or assume a backend; this workspace is a frontend TypeScript/Vite demo.
- Preserve the existing simple folder structure and avoid adding extra build frameworks.
- For browser errors, use the Vite dev server and browser console output to confirm issues.
