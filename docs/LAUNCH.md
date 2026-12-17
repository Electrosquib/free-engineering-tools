# Launch & backlink kit

Copy-paste outreach for freeengineeringtools.com. Links are the main ranking lever for a new domain; every post below links one specific calculator first, then the home page.

## Already automated
- Google Search Console: domain verified (DNS TXT), sitemap submitted.
- IndexNow: key file `public/<key>.txt` live; after every deploy run `npm run indexnow` (submits all sitemap URLs to Bing, Yandex and partners).
- GitHub: public source mirror at github.com/Electrosquib/free-engineering-tools (links the live site in repo description + README).
- Cloudflare Web Analytics: beacon code is wired and gated on `PUBLIC_CF_ANALYTICS_TOKEN` in `.env` (create the site in the Cloudflare dashboard → Web Analytics, paste the token, rebuild, deploy).

## 1. Show HN (news.ycombinator.com/submit)
- Title: `Show HN: 106 free engineering calculators that run entirely in your browser`
- URL: `https://freeengineeringtools.com/`
- First comment:
  > I built a set of browser-only engineering calculators (Ohm's law through cantilever deflection). No sign-up, no server round trip, every page shows the formula, assumptions, worked example and a textbook source. Would love feedback on which calculators to add next.

## 2. Reddit (post as text, lead with the answer, link one calculator)
- r/ElectricalEngineering: "Made a free set of reference calculators for Ohm's law, wire gauge (AWG), voltage drop and 3-phase power — all run locally in the browser, formulas + sources on each page." Link: `https://freeengineeringtools.com/calculators/electrical/`
- r/AskElectronics: LED resistor + voltage divider + RC filter links, mention shareable calc links (`#calc=` fragment).
- r/engineeringstudents: exam-prep angle — "Free calculator pages with worked examples and formulas shown (no account)".
- r/engineering: framing about the catalog (100+ tools) rather than one domain.
Check each subreddit's self-promotion rules first; answer questions in comments rather than only dropping links.

## 3. EEVblog forum
Section: General Chat (or the appropriate Projects/Products area). Short post: "Free browser-only engineering calculator site — feedback welcome", link the electrical category, offer to add calculators people ask for.

## 4. AlternativeTo
Submit as an alternative to Calculator.net / Omnicalculator: name "Free Engineering Tools", URL `https://freeengineeringtools.com/`, category Education → Calculators, short description: "Free browser-only engineering calculators for electrical, electronics, RF, energy, mechanical, civil and materials work. No sign-up, formulas and sources on every page."

## 5. GitHub awesome-list PR
- `xxczaki/awesome-calculators` (Web section): PR open — https://github.com/xxczaki/awesome-calculators/pull/252 (entry: `- [Free Engineering Tools](https://freeengineeringtools.com/) - Free browser-only engineering calculators with formulas, assumptions, and sources on every page.`)
- `a-dev/awesome-calculators`: same line, check its section names first.
One suggestion per PR, follow each list's contributing guide, never edit other entries.
