# Telecode 📱⚡

A mobile-first gamified coding challenge app built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

> Level up your coding skills — one challenge at a time.

## Features

- 🎮 **Gamified XP & levelling system** — 300 XP per level, animated progress bar
- 🔥 **Daily streak tracking** — keeps you coming back every day
- 🦊 **Nickname + avatar onboarding** — your identity, persisted locally
- 🏅 **Unlockable titles** — Rookie → Coder → Builder → Hacker → Code Wizard → Legend
- ⌨️ **Custom code keyboard** — phone-optimised keys (`=>`, `===`, `.map()`, etc.)
- 📱 **Keyboard toggle** — switch between code keys and normal phone keyboard
- 💡 **Hints on demand** — reveal a hint without spoiling the solution
- ✅ **50 mobile-friendly challenges** — JS, Strings, Arrays, Algorithms
- 📲 **Installable PWA** — offline shell + on-device data persistence

## Project Structure

```
Telecode/
├── app/                     # Next.js App Router
│   ├── layout.tsx           # Root layout + fonts
│   ├── page.tsx             # Entry point (renders AppShell)
│   └── globals.css          # Global styles + keyframe animations
├── components/
│   ├── ui/                  # Reusable primitives
│   │   ├── Avatar.tsx
│   │   ├── Badge.tsx        # Difficulty + Tag badges
│   │   ├── XPBar.tsx
│   │   └── StatCard.tsx
│   ├── screens/             # Full-page screens
│   │   ├── OnboardingScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   └── ChallengeScreen.tsx
│   ├── keyboard/            # Code keyboard
│   │   ├── CodeKeyboard.tsx
│   │   └── KeyboardToggle.tsx
│   └── AppShell.tsx         # Root state + screen router
├── lib/
│   ├── data/
│   │   ├── challenges.ts    # All challenge definitions
│   │   ├── titles.ts        # Title unlock thresholds
│   │   └── keyboard.ts      # Code key rows
│   ├── hooks/
│   │   ├── useStore.ts      # localStorage-backed user state
│   │   └── useCodeEditor.ts # Cursor-aware text insertion
│   └── utils.ts             # XP, level, streak, runUserCode helpers
├── types/
│   └── index.ts             # Shared TypeScript types
└── public/
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on your phone or browser.

## Roadmap

- [ ] Leaderboards
- [ ] Friend system
- [x] Daily challenge rotation
- [ ] Achievement badges
- [ ] Python challenge support
- [x] Offline PWA support

## Tech Stack

- [Next.js 14](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Nunito](https://fonts.google.com/specimen/Nunito) + [Fira Code](https://fonts.google.com/specimen/Fira+Code) fonts
