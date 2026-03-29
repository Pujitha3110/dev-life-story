# The Life of a Developer 🧑‍💻

> Frontend Odyssey: The Interactive Web Experience Challenge — 2026

**Live Demo:** https://dev-life-story.vercel.app/

---

## Concept

A humorous, scroll-driven storytelling website that takes you through the relatable journey of becoming a developer — from typing your first `Hello World` to pushing broken code to production at 3 AM. The experience is designed to feel alive, not just read.

The narrative is split into five chapters: The Learning Curve, The Debug Dungeon, Deadline Mode, and The Glow Up — each with its own visual identity, pastel gradient palette, and interactive moments that reward the user for scrolling.

## Design Process

The visual direction was built around a pastel + gradient system to stand out from the typical dark-mode developer aesthetic. Each section transitions into the next through color, keeping the experience cohesive without feeling repetitive. Typography is set in Poppins for a clean, modern feel with personality. All design decisions were made directly in code using CSS custom properties for a consistent token system across the entire experience.

Humor was treated as a first-class design element — the microcopy, commit messages, and counter stats are all written to get a reaction, because storytelling isn't just visual.

## Features

- Animated loader with fake compile progress bar
- Parallax blob animations in the hero (GSAP scrub)
- Scroll-triggered card stagger with random rotation (GSAP)
- Character-by-character typing animation in the Debug terminal
- Animated counters (coffee cups, bugs, stack traces)
- Deadline section shake effect for urgency
- Deploy button interaction with step-by-step fake deploy log
- Confetti burst on Glow Up section enter and deploy success
- Cursor sparkle particle trail (canvas)
- Progress bars per chapter showing skill growth
- Navbar shrink + active section highlight on scroll
- Fully responsive across desktop, tablet, and mobile

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript
- GSAP 3 + ScrollTrigger (scroll animations)
- canvas-confetti (celebration interaction)
- Google Fonts — Poppins

## Run Locally

No build step needed. Just clone and open:

```bash
git clone https://github.com/your-username/dev-life-story.git
cd dev-life-story
# open index.html in your browser
```

## Submission

- **GitHub:** https://github.com/your-username/dev-life-story
- **Live:** https://dev-life-story.vercel.app/
