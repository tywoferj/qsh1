# QHSConsultant Website

Next.js 14 healthcare consultancy website for QHSConsultant (Nigeria).

## Prerequisites

- **Node.js 18** or **20** (LTS). Avoid Node 24+ for now.
- npm (comes with Node)

## Setup and run

1. **Open a terminal** in this folder:
   ```
   c:\Users\ServiceSupport\Documents\project26\project-qhs
   ```

2. **Clean install** (fixes "next is not recognized" and "require-hook" errors):
   ```bash
   Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
   Remove-Item package-lock.json -ErrorAction SilentlyContinue
   npm install
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:** [http://localhost:3000](http://localhost:3000)

## If the site still does not load

- Ensure you use **Node 18 or 20** (run `node -v`). If you have Node 24+, install Node 20 LTS and run the steps above again.
- If you see **"next is not recognized"**, the clean install in step 2 usually fixes it.
- If you see **"Cannot find module require-hook"**, delete `node_modules` and `package-lock.json`, then run `npm install` again.

## Scripts

| Command       | Description              |
|--------------|--------------------------|
| `npm run dev`   | Start dev server (port 3000) |
| `npm run build` | Production build          |
| `npm run start` | Start production server   |
| `npm run lint`  | Run ESLint                |
