# Supan & Moksha — Wedding Celebration

A cinematic, single-page digital wedding invitation for **Supan BhaveshKumar Shah & Moksha NaishadBhai Shah**, 26 January 2027.

React + Vite · GSAP + ScrollTrigger · Lenis smooth scroll · Lucide icons · hand-written CSS (no UI framework).

> **Every unconfirmed detail is clearly marked.** Wherever information is missing (timings, venues, the bride's family, the groom's father, photographs), the site shows an elegant dashed **"To be announced" / "Details to be updated"** chip. It never shows invented details. Fill in the value in `src/data/weddingData.js` and the chip disappears.

---

## 1. Quick start

Requires **Node.js 18+** (tested on Node 24).

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:5173.

```powershell
npm run build
```

```powershell
npm run preview
```

> **Why the scripts call `node ./node_modules/vite/bin/vite.js`:** the folder name `Supan & Mokshu` contains `&`, which breaks npm's Windows command shims (`vite` would fail with *"'Mokshu\node_modules\.bin\' is not recognized"*). Calling Vite through Node avoids this. If you move the project to a path without `&`, plain `vite` works too.

To see the intro again after opening it once, use **Invitation** in the navbar or **Reopen invitation** in the footer, or clear the site's local storage.

---

## 2. Creative direction

**Concept: "Opening a beautiful memory."** The visual idea is *a royal invitation printed on ivory paper, tied with a gold thread and scattered with blush petals*.

| Layer | Role | Expression |
|---|---|---|
| **Luxury Modern** (the paper) | Structure | Ivory and champagne surfaces, editorial serif type, generous negative space, hairline gold rules |
| **Royal Indian** (the thread) | Ornament | Mandalas, paisley (buta), double gold borders, corner flourishes, a mandap arch, wax seal |
| **Romantic Floral** (the bloom) | Emotion | Blush and peach blooms, floating petals, soft gradients |

All three layers share one gold line-work style and one type pairing, so they read as a single design. Burgundy is the accent colour. The two dark burgundy sections (countdown and closing) frame the page like the covers of a book.

### Colour palette

| Token | HEX | Use |
|---|---|---|
| `--ivory` | `#FAF7F0` | Page background |
| `--ivory-warm` | `#F5EFE3` | Alternate sections |
| `--pearl` | `#FFFDF8` | Raised cards |
| `--champagne` | `#E8D8B9` | Soft gold surfaces, text on burgundy |
| `--gold-soft` | `#D8BC83` | Gold on dark backgrounds |
| `--gold` | `#B18A4A` | Primary ornament and rules |
| `--gold-deep` / `--gold-ink` | `#8C6A33` / `#6F5226` | Gold text on ivory (meets AA contrast) |
| `--burgundy` | `#682D3B` | Primary accent, buttons, names |
| `--burgundy-deep` / `-night` | `#4A1E29` / `#2E1219` | Dark sections |
| `--blush` / `--peach` | `#F2D9D5` / `#EFC6B2` | Romantic accents |
| `--charcoal` | `#292522` | Body text (14.9:1 on ivory) |
| Mehndi | `#5F7146` | Henna olive |
| Engagement | `#B07A6F` | Rose-gold |
| Haldi | `#C98A12` / `#F0B43C` | Turmeric / marigold |
| Wedding | `#7A2E3A` + antique gold | Sindoor burgundy |

Gradients (gold, gold text, burgundy night, dawn, blush) live in `src/styles/variables.css`.

### Typography

* **Cormorant Garamond** (300–600, plus italics): display, names, headings, italic accents.
* **DM Sans** (300–500): body text, labels, and the letter-spaced uppercase eyebrows.
* The type scale is fluid (`clamp()`), from mobile up to large desktop: hero, display, h2, h3, h4, lead, body, small, eyebrow.

### Spacing, radius, elevation

* 4px/8px rhythm: `--space-1` (4px) through `--space-10` (128px). Section padding is fluid from 80px to 160px.
* Radii: hairline 2px, chip 6px, card 12px, panel 24px, pill, and an arch shape for the hero photo and the Wedding card.
* Three soft burgundy-tinted shadows, plus a gold ring shadow.

### Breakpoints

| Name | Width | What changes |
|---|---|---|
| Large desktop | > 1600px | Wider container |
| Desktop / laptop | ≤ 1600 / ≤ 1280px | Navbar "Invitation" button collapses to an icon |
| Tablet | ≤ 960px | Mobile menu. Hero stacks with the photo first. Timeline moves to a left-hand rail. 6-column gallery |
| Mobile | ≤ 640px | Countdown becomes four tiles. Family invitation stacks. 2-column gallery with swipeable filters. Lightbox controls move to the bottom |
| Small mobile | ≤ 380px | Compact player and navbar |
| Landscape phone | height ≤ 560px | Intro hides its caption so the palace gateway can use the full height |

### Animation choreography

| Moment | Motion |
|---|---|
| **Intro (opens by itself)** | Night: the palace gateway rises, diyas ignite, the marigold toran swings in → a brass latch clunks and light leaks through the seam → both carved doors swing inward in 3D as gold light and dust pour out → the camera flies through the doorway → the names write in letter by letter on ivory → the site appears. Mouse and phone tilt add parallax. |
| **Intro sound** | Door creak, latch and a short shehnai phrase are synthesised live (Web Audio, no files). Browsers block sound until the visitor taps, so the intro shows a **Tap for sound** chip; tapping anywhere also turns it on. |
| **Hero** | Arch photo unmasks from below → names rise line by line → "&" springs in → gold rule draws outward. On scroll: gentle parallax and mandala rotation. |
| **Section headings** | Words rise from a mask; the ornament rule draws from the centre |
| **Story** | The intro paragraph lights up word by word as you scroll. Photos reveal from opposite directions. A gold thread fills as you read the chapters. |
| **Celebrations** | Colour-graded timeline thread fills on scroll. Cards slide in from alternating sides, nodes light up, and the illustrations draw their own lines. Sparkles twinkle (Engagement), petals float (Haldi), the sacred fire flickers (Wedding). |
| **Gallery** | Tiles un-crop in batches; hover zoom on desktop; filter changes reflow the grid |
| **Closing** | A gold halo draws around the monogram, then the lines of the message rise in turn |
| **Micro-interactions** | Magnetic buttons (fine pointer only), button sheen, animated nav underline and active-section diamond, circular mobile-menu reveal, music equaliser |

**Motion rules followed:** only `transform`, `opacity` and `clip-path` are animated. No scroll-jacking or pinned sections. The 10–16 petals are CSS-animated; the only canvas is the intro's gold dust, which stops when the intro closes. Every GSAP timeline lives in a `gsap.matchMedia()` context and is reverted on unmount. With **`prefers-reduced-motion`**, Lenis is off, no GSAP choreography runs, CSS loops stop, petals are hidden, and the intro uses a simple fade.

---

## 3. Project structure

```
├── index.html                 SEO + Open Graph metadata, fonts
├── public/
│   ├── favicon.svg            placeholder favicon
│   ├── og-image.png           WhatsApp / social share preview (1200×630)
│   ├── monogram/              ← put the supplied S & M monogram here
│   ├── images/gallery/        ← put photographs here
│   └── music/                 ← put the background song here
├── scripts/og-image.html      source used to regenerate og-image.png
└── src/
    ├── data/weddingData.js    ★ ALL names, dates, events, venues, photos, music
    ├── App.jsx / main.jsx
    ├── animations/
    │   ├── gsapAnimations.js  GSAP setup + reveal / mask / parallax / split helpers
    │   └── smoothScroll.js    Lenis ⇄ ScrollTrigger integration
    ├── hooks/                 useCountdown · useReducedMotion · useGsap
    ├── utils/calendar.js      "Save the Date" .ics generator
    ├── styles/                variables · global · animations · responsive
    └── components/
        ├── Intro/             InvitationIntro, PalaceDoors
        ├── Layout/            Navbar, Footer
        ├── Hero/              HeroSection
        ├── Countdown/         Countdown
        ├── Story/             OurStory
        ├── Family/            FamilySection
        ├── Events/            CelebrationTimeline, EventCard, EventIllustrations
        ├── Gallery/           PhotoGallery, Lightbox
        ├── Venue/             VenueSection
        ├── Closing/           FinalInvitation
        ├── Music/             MusicPlayer
        └── UI/                AnimatedButton, SectionHeading, FloralDecorations,
                               Monogram, PhotoFrame, PendingValue
```

---

## 4. Updating details and replacing assets

**All content lives in `src/data/weddingData.js`.** You never need to edit a component.

### Missing details (timings, venues, family)

Replace a `null` with the real text:

```js
// events → Wedding
time: '7:30 PM',
venue: {
  name: 'The Grand Palace Lawns',
  address: 'Street, Area, City, State PIN',
  mapsUrl: 'https://maps.app.goo.gl/xxxx', // optional: paste the exact Google Maps share link
},
```

* With an **address** (or a `mapsUrl`), the **Google Maps** and **Get Directions** buttons appear automatically. Until then the card says that directions will appear once the venue is confirmed, so no button is ever dead.
* `families.groom.parents[1].name`, `families.bride.parents[*].name` and `families.bride.familyName` work the same way.
* When the wedding time is confirmed, also update `weddingDate.iso`, e.g. `'2027-01-26T19:30:00+05:30'`. Keep the `+05:30` suffix so the countdown stays in India Standard Time for every guest. It currently counts to the start of the day (00:00 IST).

### Monogram (supplied S & M design)

1. Copy the file to `public/monogram/` (SVG or a transparent PNG at least 512×512 works best).
2. Set `monogram.src = 'monogram/your-file.svg'` and `isPlaceholder: false`.

It is used in the intro, the wax seal, hero, navbar, family card, closing and footer. It is always loaded from this path and never redrawn.

3. **Favicon:** replace `public/favicon.svg`, or export a PNG and update the `<link rel="icon">` in `index.html`.
4. **Share image:** update the `<img src>` in `scripts/og-image.html`, then regenerate:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu --hide-scrollbars --virtual-time-budget=4000 --window-size=1200,630 "--screenshot=K:\Supan & Mokshu\public\og-image.png" "file:///K:/Supan%20%26%20Mokshu/scripts/og-image.html"
```

WhatsApp is most reliable with share images **under ~300 KB**. The current PNG is ~415 KB, so for the final version consider re-saving it as a JPG (quality ~80) and updating `og:image` in `index.html`.

### Photographs

Put optimised JPG/WebP files in `public/images/` (long edge about 1600–2000px for the hero and gallery, ideally under 400 KB each), then reference them:

```js
hero.photo = 'images/couple-hero.jpg';
story.photos[0].src = 'images/story-1.jpg';
gallery = [
  { src: 'images/gallery/couple-1.jpg', alt: 'Supan and Moksha at sunset', category: 'couple', shape: 'tall' },
  // category: couple | bride | groom | family | celebration
  // shape:    tall | wide | square   (controls the editorial grid)
];
events[i].photo = 'images/mehndi.jpg'; // optional photo inside an event card
```

Until a photo is added, each frame shows an elegant labelled placeholder. Never a stock image. Gallery images are lazy-loaded.

### Music

The song plays through Spotify's official compact player, set in `music` in `weddingData.js`:

```js
music = { spotifyId: '6VBhH7CyP56BXjp8VsDFPZ', title: 'Kesariya', artist: 'Arijit Singh', fullSongUrl: 'https://…', src: null, volume: 0.2 };
```

To change it, use the id from the song's Spotify share link (`open.spotify.com/track/<id>`). Nothing loads from Spotify until a guest taps play. Guests who aren't logged in to Spotify may hear only a preview, so `fullSongUrl` links to the official video in a new tab.

To use an audio file instead, set `spotifyId: null`, add an MP3 **you have permission to publish** to `public/music/` (about 128 kbps, under 4 MB) and set `src: 'music/our-song.mp3'`. With both set to `null`, the music button is hidden.

### Gujarati version

Guests switch with **ગુજરાતી | English** in the top bar or on the opening doors; their choice is remembered. To send a link that opens in Gujarati, add `?lang=gu` (`https://your-site.com/?lang=gu`).

* All Gujarati names and wording for people, events, venues and the story are in `src/data/gujarati.js`. Buttons and labels in both languages are in `src/i18n/uiText.js`.
* Gujarati dates, weekdays, times and numerals are generated from `weddingData.js`, so change those only there. Two exceptions are written out by hand in `uiText.js`: the date in the page title, and the "24 — 26 January 2027" line above the celebrations. The lunch time in the Mameru `note` is hand-written too.
* If you reword something in `weddingData.js`, update its Gujarati as well. Anything without a Gujarati version is shown in English.

### Copy

Story chapters, the closing message, event descriptions and the footer text are all in the same data file. The story copy is deliberately general: it describes a love-cum-arranged journey without inventing specific events.

---

## 5. Deployment

The build output is a static site in `dist/`. Run `npm run build` first.

**Netlify:** drag `dist/` onto app.netlify.com/drop, or connect the repo with build command `npm run build` and publish directory `dist`.

**Vercel:** import the repo. Vercel detects Vite (build: `npm run build`, output: `dist`).

**GitHub Pages (project sub-path):** set `base: '/<repo-name>/'` in `vite.config.js`, build, and publish `dist/`. All asset paths go through `asset()`, so they respect `base`.

**After deploying:**

1. Replace `og:url` in `index.html` with your live URL.
2. Make sure `og:image` is an **absolute** URL (e.g. `https://your-site.com/og-image.png`). WhatsApp needs this to show the preview.
3. Paste the link into a WhatsApp chat to check the preview card.

---

## 6. Quality notes

* Semantic landmarks, one `h1` per view, labelled sections, a skip link, and a visible gold focus ring.
* Lightbox: Esc closes it, ← → navigate, swipe works on touch, focus is trapped while open and restored on close.
* Mobile menu and lightbox lock scrolling. Esc closes the menu.
* The countdown uses an absolute IST timestamp and re-syncs when the tab becomes visible again. After the date it switches to a celebration message.
* Fonts load with `display=swap`. Images have explicit dimensions or aspect ratios to prevent layout shift.
* Production JS is ~140 KB gzipped (React ~68 KB, GSAP ~45 KB, app ~28 KB).

---

## 7. Details still awaiting confirmation

| # | Item | Where to update |
|---|---|---|
| 1 | **Supplied S & M monogram** (a temporary placeholder is in use) | `monogram.src` + favicon + `scripts/og-image.html` |
| 3 | Background song (title and artist) | `music` |
| 4 | Optional: dress codes per event | `events[*].dressCode` |
| 5 | Live site URL for share metadata | `index.html` (`og:url`, absolute `og:image`) |
