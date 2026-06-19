# Venz Media — Rebuilt & Supercharged by Adaptive AI

A brand-new, modern rebuild of [venzmedia.com](https://www.venzmedia.com) — same brand,
same colors, same logo, brought into 2026 and wired with a working AI layer.

Built for **David @ Venz Media** to demonstrate what every one of his clients' sites
could become on **Adaptive AI** — no more WordPress, no more missed calls.

---

## ✨ What's in here

A **single self-contained `index.html`** (plus an `assets/` folder). No build step, no
dependencies, no server required. Double-click it and it runs.

| Feature | Status |
|---|---|
| Pixel-familiar Venz Media branding (navy/blue/magenta, Archivo + Poppins, real logo) | ✅ Live |
| Sticky nav + mobile menu + Services dropdown | ✅ Live |
| Hero matching their "CREATIVE / MARKETING / AGENCY" lockup | ✅ Live |
| All 6 real services (Digital, Branding, Creative Content, Social, Consulting, Media Buy) | ✅ Live |
| Animated stats, value pills, scrolling marquee bands | ✅ Live |
| Real client logo wall (16 of their actual clients) | ✅ Live |
| Testimonials, process, full footer w/ all 8 city markets | ✅ Live |
| **Working AI chat assistant** (lead-capture flow → webhook) | ✅ Live |
| **Multi-step "Book a Demo" funnel** (qualify → capture → confirm) | ✅ Live |
| **Validated contact form** (→ webhook) | ✅ Live |
| **AI Voice Receptionist** section + click-to-call | ✅ Live |

Every lead from the chat bot, the funnel, and the contact form is:
1. saved to `localStorage` (never lost), **and**
2. POSTed as JSON to your GoHighLevel webhook (once you set it — see below).

---

## 🚀 How to open it right now

- **Locally:** double-click `index.html`, or drag it into any browser.
- **Share a link instantly:** drop the folder on [Netlify Drop](https://app.netlify.com/drop) or push to GitHub Pages.

## 📦 Put it in GitHub

```bash
cd "venzmedia-rebuild"
git init && git add . && git commit -m "Venz Media rebuild"
gh repo create venzmedia-site --public --source=. --push   # needs gh CLI logged in
```

Then turn on **Settings → Pages → Deploy from branch → main** for a free live URL.

---

## 🔌 Going live in GoHighLevel (GHL)

1. **Embed the page**
   GHL → **Sites → Funnels/Websites → New** → add a **Custom Code / Blank** page →
   paste the entire contents of `index.html`.
   *(Upload the `assets/` images to GHL Media Library and swap the `assets/...` paths
   for their hosted URLs, or keep the folder alongside the file if hosting elsewhere.)*

2. **Connect leads to GHL** — open `index.html`, find the `CONFIG` block near the bottom:
   ```js
   const CONFIG = {
     GHL_WEBHOOK: "",            // ← paste your GHL Inbound Webhook URL
     PHONE: "+16024764877",      // ← swap for your GHL AI voice-agent number
     BRAND: "Venz Media"
   };
   ```
   - **GHL_WEBHOOK:** GHL → **Automation → Workflows → New → Trigger: Inbound Webhook** →
     copy the URL → paste it here. Every form/chat/funnel lead lands in that workflow
     (map fields: `name`, `email`, `phone`, `business`, `service`, `budget`, `source`, `interest`, `timeline`).
   - **PHONE:** put your **GHL AI voice agent number** here. Then every "Call Now" /
     click-to-call routes the caller straight to the AI receptionist that books appointments.

3. **AI voice agent** — point the GHL number's inbound call to your Conversation AI /
   voice agent workflow. The site is already built to drive calls to it.

> Leave `GHL_WEBHOOK` blank to run in **demo mode** — the bot, funnel, and form all work and
> show success screens; leads just log to the browser console + localStorage instead of posting.

---

## 🎨 Brand reference (pulled from the live site)

- **Navy:** `#001729` · `#002E53` · `#00447A`
- **Accent blue:** `#3481C0`  ·  **Magenta:** `#CC3366`
- **Fonts:** Archivo (display) · Poppins (body) · Jost (eyebrows) — all via Google Fonts
- **Logo:** `assets/venzmedia-logo-white.webp` (their actual white logo)

---

*⚡ Supercharged by Adaptive AI*
