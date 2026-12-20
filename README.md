# NEXA — Official Website

The official website for **NEXA Client**, the Minecraft launcher for Java Edition and Bedrock Edition. *Elevate Your Game.*

Static HTML, CSS and JavaScript: no build step, no backend, no paid hosting. Made for **GitHub Pages**.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About NEXA |
| `download.html` | Get NEXA (price and Buy button) |
| `discord.html` | Discord community |
| `terms.html` | Terms of Service (**draft**) |
| `privacy.html` | Privacy Policy (**draft**) |
| `404.html` | "Page not found" (GitHub Pages uses it automatically) |

All files sit in one folder, so the whole site uploads to GitHub in one go:

```
*.html                    the pages
style.css                 all styles
config.js                 your store link, price and Discord invite
main.js                   menu, animations, link wiring
nexa-star.svg, nexa-star-white.svg, favicon.svg   logo
schibsted-grotesk.woff2   font (SIL Open Font License, see OFL.txt)
.nojekyll                 tells GitHub Pages to serve the files as they are
```

## 1. Add your store link, price and Discord (config.js)

NEXA is paid. The site doesn't take payments itself (GitHub Pages can't). The Buy button sends people to your store's checkout page instead, e.g. Gumroad, Lemon Squeezy, a Stripe Payment Link or Tebex.

```js
window.NEXA_CONFIG = {
  PURCHASE_URL: '',   // your store checkout link
  PRICE: '',          // e.g. '$9.99' or '€7.99 one-time'
  DISCORD_INVITE: ''  // e.g. 'https://discord.gg/yourcode' (set the invite to never expire)
}
```

While a value is empty, the page shows **"Not on sale yet"**, **"Price coming soon"** or **"Invite coming soon"**, and the button does nothing, so there's never a broken link. Fill them in and every page updates.

## 2. Finish the legal pages before going public

`terms.html` and `privacy.html` are **drafts**. Each one has a gold "Draft — not ready to publish" notice at the top, and every fact that still needs checking is marked like this: `[CONFIRM: …]` (shown highlighted in gold).

Nothing in the Privacy Policy claims NEXA does or doesn't collect information; that's left for you to verify. Before publishing:

- [ ] Fill in every `[CONFIRM: …]` in `terms.html` and `privacy.html`. Search the files for `CONFIRM` to find them all.
- [ ] Have someone check them, ideally a lawyer.
- [ ] Delete the `<div class="notice">…</div>` draft notice at the top of both pages.
- [ ] Also fill in the `[CONFIRM]` items in `about.html` (who makes NEXA) and `download.html` (payment provider, one-time or subscription, how buyers get the installer, updates, Windows versions, install size, SmartScreen note).
- [ ] Terms: fill in section 4a, Purchases and refunds. The refund policy must follow consumer law where your buyers live.

## 3. Put it on GitHub Pages

1. Create a GitHub repository, for example `nexa-website` (or `<your-username>.github.io` for a root address).
2. Upload **everything in this folder** to the repository root, including the hidden `.nojekyll` file. Use **Add file → Upload files** on github.com, or:
   ```bash
   git init
   git add .
   git commit -m "NEXA website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/nexa-website.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/nexa-website/`.

**Custom domain (optional):** in **Settings → Pages → Custom domain**, enter your domain (e.g. `nexaclient.com`), add the DNS records GitHub shows you at your domain registrar, then tick **Enforce HTTPS**.

## Try it on your computer

Open `index.html` in a browser, or run a tiny local server in this folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Notes

- No cookies, analytics or tracking scripts, and no requests to other websites. The font is stored in this folder.
- Animations respect the "reduce motion" setting, and the site works without JavaScript (links stay as placeholders).
- The footer carries the required notice: *Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.*
