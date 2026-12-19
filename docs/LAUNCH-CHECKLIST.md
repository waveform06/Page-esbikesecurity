# Launch checklist

## Before going live

- [ ] Set up a real contact email and update `contactEmail` in `src/data/site.ts`.
- [ ] Replace placeholder links in `src/data/links.json` with tracked affiliate links as programmes approve you.
- [ ] Confirm every `TBC` price or rating. To list them: `grep -rn 'class="tbc"' src/content`.
- [ ] Re-check all prices. They were as seen in December 2026.
- [ ] Check the `/go/` keys still point at the right product pages.
- [ ] Point the ebikesecurity.co.uk domain at your host, and turn on HTTPS.
- [ ] Submit `https://ebikesecurity.co.uk/sitemap-index.xml` to Google Search Console and Bing Webmaster Tools.

## Compliance (UK)

- [ ] **Affiliate disclosure (ASA/CAP code and CMA guidance):** every "best" page shows a disclosure at the top, and `/affiliate-disclosure/` explains the details. Keep these if you change the layout.
- [ ] **Amazon Associates:** the disclosure page includes Amazon's required statement. Don't show Amazon prices unless they come from Amazon's API.
- [ ] **Insurance pages:** promoting insurance falls under FCA financial-promotion rules. The pages carry a "not advice" notice. Check each insurer's affiliate terms (many require approved wording), and consider professional advice before going live.
- [ ] **Cookies:** the site currently sets no cookies of its own. If you add analytics or ads, add a consent banner and update `/privacy/`.

## Content to check (from the drafting notes)

- [ ] **Abus Granit XPlus 540:** confirm whether it now has a powered-cycle rating.
- [ ] **Abus Bordo Granit:** the 6500K is listed as Sold Secure Gold, and the older XPlus 6500 has been replaced.
- [ ] **PowUnity BikeTrax:** the price is from 2022.
- [ ] **Knog:** the affiliate programme runs on AvantLink, so confirm it pays on UK sales.
- [ ] **AirTag:** check the current anti-stalking behaviour before publishing the tracker pages.
- [ ] **Ground anchors:** ask the makers to confirm the minimum concrete depths and drill bit sizes quoted (100mm, 12–16mm).
- [ ] **Home insurance limits:** check the typical single-item limits quoted (£1,000–£1,500) against current policies.
- [ ] **"10% of the bike's value" rule:** keep it or remove it to suit your voice.

## From the design review (docs/design/DESIGN-LOG.md)

- [ ] Add a source link for each security rating (the product's Sold Secure listing or the maker's certificate page). The design panel asked for this, and only the site owner can verify the URLs.
- [ ] Fill in the prices marked TBC. They stay visible as TBC until confirmed: the panel chose an honest gap over hiding the cells.
- [ ] Confirm the Hiplok DXXL's rating. It sits outside the ranking under "Also worth a look" until then.
- [ ] Review the reworded claims on the locks page (maker's claims attributed; BikeRadar and Cyclingnews named). Keep them attributed if you edit them.

## Nice to have later

- [ ] Product photos from merchant affiliate feeds or press packs. Don't use images copied from other sites.
- [ ] A separate e-scooter section once UK law changes.
- [ ] Analytics (consent-free options such as Plausible or Cloudflare Web Analytics avoid a cookie banner).

## From the final design review (R5)
- [ ] Home security: say who calls the Asgard Annexe Plus E "insurance approved" (or add "maker's claim").
- [ ] Home security: give the Oxford AnchorForce's Sold Secure grade, or write "grade TBC".
- [ ] Link the BikeRadar quote (home security) and the Cycling Weekly quote (trackers) to the reviews they come from.
- [ ] Optional wording: insurance legend "can pay out if never recovered"; About page "making e-bikes harder to steal".
