# PURE ORIGINS – Website

Premium healthy food brand website built with **Next.js + Tailwind CSS**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation & Run

```bash
# 1. Extract the ZIP and open the folder
cd pure-origins

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
pure-origins/
├── pages/
│   ├── _app.js          # App entry, global styles
│   ├── _document.js     # HTML head, fonts
│   ├── index.js         # Home page
│   ├── about.js         # About page
│   ├── products.js      # Products page
│   └── contact.js       # Contact page
│
├── components/
│   ├── Layout.js        # Shared layout wrapper
│   ├── Navbar.js        # Sticky responsive navbar
│   └── Footer.js        # Footer with links
│
├── styles/
│   └── globals.css      # Global styles + animations
│
├── public/              # Static assets (favicon, images)
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── package.json
```

---

## 🎨 Brand Details

| Property | Value |
|---|---|
| Brand Name | PURE ORIGINS |
| Primary Green | #2E7D32 |
| Secondary Green | #4CAF50 |
| Mid Green | #457d49 |
| Light Green | #E8F5E9 |
| Cream White | #FAFAF7 |
| Dark Text | #1B1B1B |
| Display Font | Manrope |
| Body Font | Poppins |

---

## 📞 Contact

**Phone / WhatsApp:** +91 81779 28373

---

## 🌿 Pages Included

1. **Home** – Hero, marquee strip, products, why us, lifestyle, testimonials, CTA
2. **About** – Story, mission, values, timeline
3. **Products** – Detailed product cards with benefits
4. **Contact** – Form + WhatsApp button + contact info

---

## ✅ Features

- Fully responsive (mobile, tablet, desktop)
- Sticky transparent navbar that becomes opaque on scroll
- Animated scroll-reveal effects
- Product card hover lift animations
- Scrolling marquee text strip
- Hero with overlay and animated text
- WhatsApp chat integration
- Google Fonts: Manrope + Poppins
- Next.js Image optimization
- SEO meta tags

---

## 🚢 Deployment

Deploy easily to **Vercel** (recommended):

```bash
npm install -g vercel
vercel
```

Or to **Netlify**, **Railway**, or any Node.js hosting.
