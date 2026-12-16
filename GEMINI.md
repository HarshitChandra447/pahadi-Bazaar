# Pahadi Bazaar (`pahadi-bazaar`) — Agentic Coding Rules

## Project Context
- **Workspace:** `D:\Downloads\pahadi-bazaar-react-tailwind-v12\pahadi-bazaar`
- **Stack:** React, Vite, and Tailwind CSS (`npm run build` / `npm run dev`).
- **Baseline:** Built on top of the `baseline v12` Git commit on `master`.

## Core Feature Preservation Rules
Do **not** remove, break, or regress any of these existing storefront features unless explicitly asked:
1. **Product Catalog & Zoom:** Preserve product listing behavior, INR pricing, and product zoom controls (75% to 225% zoom) without breaking modal open/close or zoom levels.
2. **Cart Controls:** Preserve cart drawer/state behavior, item additions, quantity adjustments, and item removal.
3. **Authentication / Login:** Preserve existing login/session behavior without locking out guest browsing unless requested.
4. **Saved Addresses:** Preserve user address storage and selection/creation flow without wiping saved addresses across edits.
5. **Checkout & Orders:** Preserve checkout flow, order creation, and order history/tracking.

## Workflow & Verification Rules
1. **Plan Before Editing:** Before modifying files, list which files will change, explain the planned edit briefly, and ask for confirmation before non-trivial or multi-file changes.
2. **Scope Discipline:** Keep changes focused on the requested task; avoid unrelated rewrites, unrequested dependency upgrades, or deleting existing features.
3. **Build Gate:** After any code edit, run `npm run build` and confirm it completes with zero errors before finishing. If `npm run build` fails, diagnose and fix the error before reporting completion.
4. **Git Safety:** Leave `.git` history intact and report modified files and build results clearly after each step.
