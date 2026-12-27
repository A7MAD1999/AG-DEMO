# Alvard Group website — static, bilingual (EN `/`, AR `/ar/`), dark/light
Deploy: upload this folder to any static host (Netlify / Cloudflare Pages read `_headers` and `_redirects`; on cPanel just upload).
Structure: gateway home + 9 peer disciplines (engineering, simulation, industrial, rnd, software, corporate, design-build, outsourcing, energy). Each has its own accent colour and hero pattern (ACC in sitedata.py, CSS per `body[data-div]`).
Source: `source/` (Python generator). Rebuild: `cd source && python3 build.py` (set OUT/BASE as needed). Page content lives in `source/sitedata.py`, `source/data_*.py`, and long-form service pages in `source/deep/*.json` (EN+AR, 126 of 136 services; 9 still templated: industrial integrated-plants, fuel-cracking, furnaces, waste-recycling, carbon-capture; energy hybrid-storage, wind, hydropower, geothermal). To add a deep page, add `division__slug.json` with the same keys.

Before launch
1. Photos: replace `assets/img/photos/*.jpg` with real photography, same file names. Project cards without a drawing show a neutral "sheet on request" plate; add images in `sitedata.py` (PROJECTS).
2. Forms: add `<meta name="alvard-form-endpoint" content="https://formspree.io/f/XXXX">` (any JSON endpoint) to enable direct submit → thank-you page. Without it, forms open WhatsApp/email.
3. Analytics (off by default, no cookies): add `<meta name="alvard-analytics" content="plausible:alvardgroup.com">` or `ga:G-XXXX`. Events: click_whatsapp, click_phone, click_email, lead_submit, home_ac_survey.
4. Domain: BASE in `sitedata.py` is assumed https://alvardgroup.com. If replacing the live site, fill `_redirects` and submit `sitemap.xml`.
5. Verify: phone numbers, claims, client names/permission, privacy page (draft — legal review), Arabic copy (native review).


## Launch integrations
See `integrations/SETUP-CHECKLIST.md` (Bitrix24 routing, Zoho Mail DNS, analytics, self-hosted fonts, domain). Settings live in `source/config.json`.
