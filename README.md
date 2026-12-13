# Captain Vaishnavi’s River Crossing

A cutesy 2D river-crossing puzzle game built with React, Framer Motion, and Tailwind CSS. Production-ready for Vercel.

## Features

- 🚣 2D cutesy UI with animated river, boat, oars, clouds, fish, lily pads, and flowers
- 🎭 Peak-detail character sprites (96×96 SVG, photo-realistic designs): Vaishnavi, Varun, Dhruv, Sachin, Pragati, Mayank
- 🎮 Full puzzle logic with 9 fail traps — every trap has a unique funny animation AND unique sound effect
- 🔊 Web Audio API sound effects (clicks, rowing, splashes, per-rule fail tones, victory fanfare)
- 🏆 Star rating system based on crossing efficiency (≤7, 9–11, 13–15)
- 📖 Interactive rulebook with trap explanations
- 📱 Mobile-responsive with tactile ink-border buttons
- 🎬 Intro comic prologue + fullscreen support

## Tech Stack

- [React 18](https://react.dev/)
- [Framer Motion 10](https://www.framer.com/motion/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Vite 5](https://vitejs.dev/)
- Deployed on [Vercel](https://vercel.com/)

## Getting Started

### Install dependencies

```bash
npm install
```

### Run dev server

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot reload.

### Build for production

```bash
npm run build
```

Output goes to `dist/`, ready for static hosting.

### Preview production build

```bash
npm run preview
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/dashboard).
3. Vercel auto-detects the Vite build (`vercel.json` is included).
4. Deploy — no build command or output directory changes needed.

## Project Structure

```
├── vercel.json          # Vercel deployment config
├── vite.config.js       # Vite build config
├── tailwind.config.js   # Tailwind theme
├── postcss.config.js    # PostCSS plugins
├── eslint.config.js     # ESLint flat config
├── index.html           # Entry HTML
├── favicon.svg          # App icon
├── package.json         # Dependencies & scripts
├── src/
│   ├── main.jsx         # React entry point
│   ├── App.jsx          # Main game component (state + rules + render)
│   ├── index.css        # Tailwind + custom keyframes
│   ├── data/
│   │   ├── characters.js
│   │   └── rules.js
│   ├── utils/
│   │   ├── ruleEngine.js
│   │   └── sfx.js
│   └── components/
│       ├── VaishnaviAvatar.jsx
│       ├── CharacterSprite.jsx
│       ├── CharacterCard.jsx
│       ├── Boat.jsx
│       ├── FirstFailScene.jsx
│       ├── DisasterStageAnimation.jsx
│       ├── SplashBurst.jsx
│       ├── Environment.jsx
│       └── IntroModal.jsx
```

## Game Rules

- Vaishnavi always rows; boat carries max 2 passengers + captain.
- Boat cannot row empty.
- At most 1 passenger may disembark per docking (1-Drop Rule).
- Win by getting everyone to Shore 2 in ≤15 crossings.
- Fail traps trigger unique animations and sounds:

| Trap | Trigger | Zone |
|------|---------|------|
| IPL Turf War | Varun + Dhruv without Pragati | All Zones |
| Spreadsheet Audit | Pragati + Sachin without Mayank | All Zones |
| Phone Yeeted | Varun + Pragati alone | All Zones |
| Sleep-Roll Splash | Mayank alone | Shore 1 & 2 |
| Shayrana Mehfil | Dhruv alone | Shore 1 & 2 |
| Momos Heist | Sachin + Dhruv | Shore 2 |
| Tensors Lore | Varun + Sachin + Mayank | Shore 2 |
| Stranded Cricket Bro | Varun alone with Vaishnavi | Boat |
| Mid-River Standstill | Pragati + Vaishnavi | Boat |
| Captain Quit | 16th crossing attempted | Global |

## License

MIT
