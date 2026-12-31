<div align="center">

# 👑 Royal Indian Wedding Invitation — Luxury Digital Template

**An ultra-premium, mobile-first interactive wedding invitation website built with React, Framer Motion, and Tailwind CSS.**

Designed as a bespoke digital stationery experience—complete with a 3D hardcover book opening, scroll-driven Rajasthani Jharokha palace gates, synchronized background piano music, multi-layer parallax, and dual-venue concierge directions.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=fff)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=fff)](https://www.framer.com/motion/)
[![Mobile First](https://img.shields.io/badge/Design-Mobile_First-6B1124?style=for-the-badge)](#)

<br />

[✨ Live Demo](https://surajcyriac.github.io/wed/) · [🎨 Customization Guide](./CUSTOMIZATION.md) · [🚀 Deploy Guide](#-deployment) · [💼 Commercial License](./LICENSE)

<br />

<img src="./public/image/royal-palace-bg.jpg" alt="Royal Indian Wedding Invitation Preview" width="88%" style="border-radius: 16px;" />

</div>

---

## ✨ Signature Luxury Experiences

Every interaction is crafted to feel like unboxing an heirloom royal Indian wedding card on a smartphone:

| Section | Interactive Experience |
| :--- | :--- |
| **1. Royal Welcome Curtain** | Centered gold-foil invocation (`॥ श्री गणेशाय नमः ॥`), custom SVG Lord Ganesh crest, couple names reveal, and a 1-tap **"Tap to Begin Celebration"** audio-sync entry. |
| **2. 3D Hardcover Book Opening** | True 3D maroon velvet hardcover with gold corner clasps and cream page-block depth. Tapping swings the cover open in 3D, zooms into the inside invitation at razor-sharp 1:1 resolution for a 3-second reading hold, and dissolves smoothly into the site. |
| **3. Mughal Arch Invitation** | Sculpted double-gold scalloped arch with gilded apex crest, corner paper flowers, couple credentials, and parents' blessings. |
| **4. 3D Jharokha Palace Gates** | Tall arched double palace doors with brass filigree and an embossed golden monogram seal that **automatically ease open in 3D** as the guest scrolls them to the center of the viewport. |
| **5. Live Countdown & Calendar** | Real-time Days / Hours / Mins / Secs counter framed in royal maroon-and-gold tiles with one-tap **Add to Google Calendar**. |
| **6. Wedding Festivities Carousel** | Touch-swipeable ceremony cards (*Mehendi, Haldi Carnival, Sangeet, Wedding*) with custom SVG ceremony illustrations and dress-code color swatches. |
| **7. Our Story Infinite Marquee** | Continuous, GPU-accelerated 60fps infinite photo ribbon over a softly blurred romantic bonding backdrop (tap or hold any photo to pause). |
| **8. Grand Reception & Dual Venues** | Frosted velvet glassmorphism suite over a parallax twilight Udaipur palace courtyard, showing **both Wedding and Reception venues** side-by-side with stylised maps, one-tap **Google Maps Directions**, and **Copy Address**. |
| **9. Stutter-Free Ambient Music** | Standalone singleton audio player decoupled from React's render cycle with smooth fade-in/out, custom start timestamp (`startAtSeconds`), and auto-pause on tab hide. |

---

## ⚡ Performance & Craft

- **Mobile-First & Notch-Safe:** Built for `360px–430px` phones first with `env(safe-area-inset-*)` support for iPhone Dynamic Island / Home Indicator and `44px+` touch targets.
- **Code-Split & Fast:** Below-the-fold sections are lazy-loaded (`React.lazy`) and prefetched during idle frames while the 3D book is on screen, keeping initial load instant.
- **60fps Battery-Friendly:** Canvas falling petals pause automatically when the browser tab is hidden and honor `prefers-reduced-motion`.

---

## 🎨 5-Minute Client Customization

This template is engineered so you can personalize an entire wedding website for a new couple in minutes—**all couple details, dates, events, photos, venues, and music live in a single data file**:

1. **Edit [`src/data/weddingData.js`](./src/data/weddingData.js)** — update couple names, parents, wedding date/muhurat, festivities, story chapters, reception details, venue links, and music `startAtSeconds`.
2. **Swap Couple Photos** — replace the files in `public/image/` (`image1.jpeg` – `image5.jpeg`).
3. **Swap Background Music** — replace `public/audio/beanie-piano.mpeg` and update `music.src` & `music.startAtSeconds` in `weddingData.js`.

👉 See the full step-by-step walkthrough in **[CUSTOMIZATION.md](./CUSTOMIZATION.md)**.

---

## 🛠️ Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/surajcyriac/wed.git
cd wed

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Build optimized production bundle
npm run build
```

---

## 📁 Project Structure

```text
├── public/
│   ├── audio/                 # Background music track
│   └── image/                 # Couple story photos & palace/bonding backdrops
├── src/
│   ├── components/
│   │   ├── WelcomeIntro.jsx           # Centered welcome reveal & audio entry
│   │   ├── RoyalBookOpening.jsx       # 3D hardcover book swing + reading zoom
│   │   ├── InvitationHero.jsx         # Mughal scalloped arch invitation
│   │   ├── RoyalScrollReveal.jsx      # Scroll-driven 3D Jharokha palace gates
│   │   ├── CountdownSection.jsx       # Live countdown & Google Calendar link
│   │   ├── FestivitiesCarousel.jsx    # Swipeable ceremony cards & dress codes
│   │   ├── StoryCarousel.jsx          # Continuous infinite photo marquee
│   │   ├── ReceptionVenueSection.jsx  # Grand Reception + Dual Venue Concierge
│   │   ├── ParallaxBackdrop.jsx       # Multi-layer drifting mandalas & bokeh
│   │   ├── FallingPetals.jsx          # 60fps canvas rose & marigold petals
│   │   ├── RoyalOrnaments.jsx         # Bespoke SVG Ganesh, Toran & ceremony art
│   │   └── MusicPlayer.jsx            # Floating audio toggle button
│   ├── data/
│   │   └── weddingData.js             # Single-file client configuration
│   ├── utils/
│   │   └── weddingAudio.js            # Detached singleton audio controller
│   ├── App.jsx
│   └── index.css                      # Royal theme, damask patterns & 3D styles
├── CUSTOMIZATION.md
├── LICENSE
└── vite.config.js
```

---

## 🚀 Deployment

The built `dist/` folder is 100% static and deploys free on any modern host:

- **GitHub Pages:** Included [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) automatically builds and deploys on every push to `main` (enable under *Settings → Pages → Source: GitHub Actions*).
- **Vercel / Cloudflare Pages:** Connect the repo with build command `npm run build` and output directory `dist`.
- **Netlify Drop:** Run `npm run build` and drag-and-drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

---

## 💼 Commercial Licensing & Custom Orders

Want a personalized version of this Royal Wedding Invitation website for your wedding or client?

- **License:** All rights reserved — see [LICENSE](./LICENSE) for commercial usage terms.
- **Author:** **Suraj Cyriac** — [@surajcyriac](https://github.com/surajcyriac)

<div align="center">
  <sub>Crafted with care for unforgettable celebrations ✨</sub>
</div>
