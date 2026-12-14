# gj.ee

Static website for Good Job OÜ. Plain HTML and CSS, no build step, no JavaScript.

- `/index.html` is Estonian (default), `/en/index.html` is English.
- Shared styles in `/assets/style.css`. Light and dark mode follow the visitor's system setting.

## Preview locally

    python3 -m http.server 8000

then open http://localhost:8000.

## Placeholders to replace

Search for `PLACEHOLDER` in the HTML. Guessed content:
- Hero tagline and intro
- The four service cards (guessed from the registered activity, IT consultancy)
- The About paragraph

Confirmed facts (from the business register): name, registry code, VAT number, founding date, address, email.

## Deploy

Any static host works: copy the whole folder to the web root.

## Hosting on GitHub Pages (gj.ee)

`CNAME` (contains `gj.ee`) and `.nojekyll` are already in the folder.

1. Push this folder to a GitHub repo. A public repo works on the free plan; a private repo needs GitHub Pro.
2. Verify gj.ee first: GitHub, Settings > Pages > Add a domain. It gives you a `_github-pages-challenge-teadur` TXT record to add.
3. Go to the repo's Settings > Pages and pick Source: Deploy from a branch, `main`, `/ (root)`. Set Custom domain to `gj.ee`.
4. DNS. Change only the apex A/AAAA records and `www`. Leave MX, SPF/DKIM TXT and `nc` alone.
   - `gj.ee` A: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `gj.ee` AAAA (optional): 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
   - `www` CNAME: teadur.github.io
   - If the apex has a CAA record, it must allow letsencrypt.org.
5. Once the certificate is issued (up to 24 h), tick Enforce HTTPS.
