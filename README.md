# FELPRA Daily Briefing (blog.felpra.ai)

Static Astro site for the FELPRA Daily Briefing: a market briefing published twice a day in Korean and English,
with hypotheses that are fixed in advance and checked in public. Research information, not investment advice.

## Layout

- `src/data/briefing/`: one JSON file per issue. Both language pages are built from it.
- `src/content/market/`, `src/content/spotlight/`: archived posts from earlier formats
- `src/pages/anchors/`, `public/anchors/`: weekly anchors of the prediction ledger
- `src/lib/publicScope.mjs`: what the public build never serves

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # ./dist
npm test         # builds a throwaway copy; never touches this tree
```

Pushing to `main` builds the site and deploys it to GitHub Pages.

## For AI agents

Start with [llms.txt](https://blog.felpra.ai/llms.txt). It explains the issue IDs, the five labels and how to cite.
