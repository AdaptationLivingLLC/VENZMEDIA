# Venz Media — Rebuilt & Supercharged by Adaptive AI

A brand-new, modern, **multi-page** rebuild of [venzmedia.com](https://www.venzmedia.com) —
same brand, same colors, his real logo — brought into 2026 and wired with a working AI layer
and the full **Adaptive AI** platform offering that David can resell and run for his clients.

---

## 🗂️ Pages (real multi-page site)

| File | Page |
|---|---|
| `index.html` | Home |
| `ai-platform.html` | **Adaptive AI Platform** (the reseller/offering hub) |
| `digital-service.html` | Digital Service |
| `branding.html` | Branding |
| `creative-content.html` | Creative Content |
| `social-media.html` | Social Media |
| `consulting.html` | Consulting |
| `media-buy.html` | Media Buy |
| `case-studies.html` | Case Studies (filterable, real clients) |
| `blog.html` | Blog (real article titles + categories) |
| `contact.html` | Contact (real HQ address + map + full form) |

Every page shares **one design system** (`assets/site.css`) and **one engine**
(`assets/site.js`). The header, footer, AI chat widget, and "Book a Demo" funnel are
injected by `site.js` on every page, so the whole site stays perfectly consistent and
is trivial to update in one place.

## 🤖 Adaptive AI offerings woven throughout

Front-and-center on the home page and the dedicated `ai-platform.html`, plus a tailored
"Powered by Adaptive AI" section on every service page:
**AI Employees** (voice/chat/SMS agents) · **Custom Websites & Funnels** · **AI-Powered SEO** ·
**Social Media Marketing** · **Reputation Manager** · **Missed-Call Text-Back** · **All-in-One CRM** ·
**Email & SMS Campaigns** · **Online Booking & Payments** · **Analytics Dashboard**.

## ✨ Working features (no placeholders)

- **AI chat assistant** (every page) — answers questions + runs a real lead-capture flow.
- **Multi-step "Book a Demo" funnel** — qualify → capture → confirm.
- **Validated forms** (contact + newsletter) → webhook.
- **Live AI phone demo**, animated counters, scroll reveals, filterable case studies, FAQ accordions.
- Every lead (chat, funnel, form) is saved to `localStorage` **and** POSTed to your GHL webhook.

---

## 🚀 Open it now

- **Locally:** double-click `index.html` (all pages link relatively, so navigation works offline).
- **Instant live link:** drop the whole folder on [Netlify Drop](https://app.netlify.com/drop), or push to GitHub Pages.

## 📦 GitHub

```bash
cd "venzmedia-rebuild"
git add . && git commit -m "Update"
gh repo create venzmedia-site --public --source=. --push   # gh CLI logged in
```
Then **Settings → Pages → Deploy from branch → main** for a free URL.

---

## 🔌 Go live in GoHighLevel (GHL)

1. **Connect leads** — open `assets/site.js`, edit the `CONFIG` block at the top:
   ```js
   const CONFIG = {
     GHL_WEBHOOK: "",            // ← paste your GHL Inbound Webhook URL
     PHONE: "+16024764877",      // ← your GHL AI voice-agent number
     ...
   };
   ```
   - **GHL_WEBHOOK:** GHL → Automation → Workflows → New → Trigger **Inbound Webhook** → copy the URL.
     Lead fields posted: `name, email, phone, business, service/interest, budget, timeline, help, source`.
   - **PHONE:** your GHL AI voice-agent number — every "Call Now" / click-to-call routes to it.
2. **Embed pages** — recreate each `.html` as a page in a GHL Funnel/Website (paste into a Custom-Code/Blank
   page), and upload the `assets/` images to the GHL Media Library (swap the `assets/...` paths for hosted URLs),
   or host the whole folder on Netlify/GitHub Pages and point the domain at it.

> Leave `GHL_WEBHOOK` blank to run in **demo mode** — chat, funnel, and forms all work and show
> success screens; leads just log to the console + localStorage.

---

## 🎨 Brand reference (pulled from the live site)

- **Navy:** `#001729` · `#002E53` · `#00447A` — **Accent blue:** `#3481C0` — **Magenta:** `#CC3366`
- **Fonts:** Archivo (display) · Poppins (body) · Jost (eyebrows)
- **Logo:** `assets/venzmedia-logo.png` (David's new neon-bulb logo, background knocked out to transparent)

---

*⚡ Supercharged by Adaptive AI*
