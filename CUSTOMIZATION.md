# 🎨 Client Customization Guide

Follow this quick checklist to rebrand this Royal Indian Wedding Invitation template for any new couple in under 5 minutes.

---

## 1. Update Couple, Dates, Events & Venues
Open **`src/data/weddingData.js`** and edit:

- **`music`**:
  - `src`: Path to your audio file inside `public/audio/`.
  - `startAtSeconds`: Exact second where the song should begin (e.g., `25` for `0:25`).
- **`couple`**: Groom & Bride names, degrees/titles, parents' names, and family sign-off.
- **`wedding`**:
  - `isoDate`: ISO-8601 wedding timestamp with timezone (e.g., `'2027-02-02T11:48:00+05:30'`) — powers the live countdown automatically.
  - `dateDisplay`, `timeDisplay`, `venueShort`, `city`, `fullAddress`, `mapsUrl`, and `calendarUrl`.
- **`festivities`**: Add, edit, or reorder ceremonies (`mehendi`, `haldi`, `sangeet`, `wedding`) with their dates, venues, dress codes, and `swatchColors`.
- **`story`**: Update chapter titles, captions, places, years, and `image` paths (plus optional `objectPosition`, e.g. `'50% 20%'`, to fine-tune portrait framing).
- **`reception`**: Reception date/time, venue name, address, and Google Maps link.

## 2. Replace Couple Photos
Drop your client's vertical/portrait photos into **`public/image/`** (recommended width: `800–1200px` JPEG/WebP for fast mobile loading) and match the filenames in `src/data/weddingData.js`.

## 3. Replace Background Music
1. Place your `.mp3` or `.mpeg` track inside **`public/audio/`**.
2. Update `music.src` and `music.startAtSeconds` in `src/data/weddingData.js`.
3. Update the button label/aria-label in `src/components/MusicPlayer.jsx` if desired.

## 4. Update Page Title & Share Preview
Open **`index.html`** and update:
- `<title>` (browser tab title)
- `<meta name="description" ...>` (WhatsApp / link share preview text)

## 5. Customize Royal Book Cover & Monogram
- Update the initials (`S & S`) on the golden wax seal inside **`src/components/RoyalScrollReveal.jsx`**.
- Update the date stamp and couple names on the 3D book cover inside **`src/components/RoyalBookOpening.jsx`**.

## 6. Build & Deliver
```bash
npm run build
```
Upload the generated **`dist/`** folder to Netlify, Vercel, Cloudflare Pages, or GitHub Pages and share the live HTTPS link with your client!
