# Deflexai Hero App

Full Next.js 15+ application featuring the animated hero component with concentric SVG orbit rings, staggered integration icons, floating navbar, notification cards, and social proof.

## Tech Stack

- **Framework:** Next.js (App Router, React 19)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations:** Motion (`motion/react`)
- **Icons:** Lucide React (`lucide-react`)
- **Typography:** Inter (`next/font/google`)

## Project Structure

```
hero-app/
├── app/
│   ├── globals.css      # Tailwind v4 import & orbit-spin keyframe definition
│   ├── layout.tsx       # Root layout configuring Inter font variable
│   └── page.tsx         # Main page importing and rendering Hero
├── components/
│   └── hero.tsx         # The hero component with SVG rings & motion animations
├── package.json
├── tsconfig.json
├── postcss.config.mjs
└── next.config.ts
```

## Getting Started

1. Navigate to the project directory:
   ```bash
   cd hero-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.
