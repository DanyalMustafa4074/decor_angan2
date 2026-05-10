# Decor Aangan — Website (Cinematic Edition)

Bespoke event styling website. Single-page, fully responsive, image-led.

## What's new in this version

- **Big full-bleed image hero** with floating photo cards, animated zoom, and a stats bar
- **Real wedding/event photos throughout** — sourced from Unsplash CDN (free for commercial use, loads automatically)
- **Image-led service cards** with hover zoom
- **Parallax mid-page banner** with a strong CTA
- **Instagram strip** showing 6 tiles all linking to your @decor_angan page
- **Floating WhatsApp button** that pulses, bottom-right corner of every page
- **Social icons in the nav, contact section, and footer**
- **New email**: `hadecorangan@gmail.com`

## Files

```
decor-aangan/
├── index.html      ← all the page content
├── styles.css      ← all the styling
├── script.js       ← interactions
└── README.md       ← this file
```

No build step. Open `index.html` and it works.

---

## Run it locally

**Easiest:** Double-click `index.html`.

**Better (auto-refreshes on edits):**
```bash
cd decor-aangan
python3 -m http.server 8000
```
Visit `http://localhost:8000`.

---

## Deploy free to Vercel (3 minutes)

The smoothest path:

```bash
# Install once
npm install -g vercel

# From inside the folder
cd decor-aangan
vercel
```

Hit Enter on every prompt to accept defaults. You get a preview URL instantly. Then:

```bash
vercel --prod
```

Done. Live at something like `decor-aangan.vercel.app`. Connect a custom domain in Vercel dashboard → Settings → Domains.

---

## Replacing the placeholder photos with your own

Right now the site uses high-quality Unsplash photos as placeholders so it looks great out of the box. To swap in your real Decor Aangan work:

1. Make a folder called `assets` inside `decor-aangan/`.
2. Drop your images in (e.g. `assets/walima-pearl.jpg`, `assets/mehndi-marigold.jpg`).
3. In `index.html`, find the Unsplash URLs (search for `images.unsplash.com`).
4. Replace each one with `assets/your-image.jpg`.

Example — find this:
```html
<img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=2400&q=90" alt="..." />
```

Replace with:
```html
<img src="assets/hero-banner.jpg" alt="..." />
```

The image slots, in order of importance:
- Hero banner (huge full-bleed photo behind the headline)
- 2 floating cards on hero
- About section: 2 images
- 4 service cards
- Mid-page parallax banner
- 6 portfolio items
- 6 Instagram tiles
- Contact section background

Recommended sizes: hero ~2400px wide, others ~800–1200px wide. Compress with [tinyjpg.com](https://tinyjpg.com) before uploading.

---

## Connecting the contact form (optional)

Right now the form shows a "thank you" toast and logs to the browser console. To actually receive emails at `hadecorangan@gmail.com`:

### Quickest — use Formspree (free for 50/month)
1. Sign up at [formspree.io](https://formspree.io) using `hadecorangan@gmail.com`.
2. Create a new form, copy the form ID (e.g. `xayzlwkn`).
3. In `index.html`, find:
   ```html
   <form class="contact-form" id="contactForm">
   ```
   Change to:
   ```html
   <form class="contact-form" id="contactForm" action="https://formspree.io/f/xayzlwkn" method="POST">
   ```
4. In `script.js`, **remove** the line `e.preventDefault();` inside the form submit handler so the form actually submits.

### Even quicker — make submit open WhatsApp
In `script.js`, uncomment the line:
```js
// setTimeout(() => window.open(wa, '_blank'), 1200);
```
Now form submissions auto-open WhatsApp pre-filled with all the form info, ready to send to your number.

---

## Editable content reference

Open `index.html` in any text editor (TextEdit, Notepad, VS Code) and search for these:

| To change | Search for |
|---|---|
| Phone number | `923340668436` |
| Email | `hadecorangan@gmail.com` |
| Instagram handle | `decor_angan` |
| Hero headline | `Where every` |
| Stats numbers | `200+`, `6.5K`, `5★`, `6 Yrs` |
| Service descriptions | The `<article class="service-card">` blocks |
| Testimonials | The `<figure class="testi">` blocks |

---

Built for **Decor Aangan**, Lahore.
