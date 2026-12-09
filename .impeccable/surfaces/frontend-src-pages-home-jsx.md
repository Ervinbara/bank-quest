---
version: 1
slug: "frontend-src-pages-home-jsx"
primary_target: "frontend/src/pages/Home.jsx"
related_targets: ["frontend/src/pages/Demo.jsx"]
---

# Surface brief — public homepage + demo

Scope: `/` (Home.jsx) and `/demo` (Demo.jsx). Mode: Persuade.
Audience: financial advisors (CGP, bank advisors, brokers) discovering FinMate; recruiters as secondary readers.
Primary action: "Voir la fiche exemple" (/demo, door 1). Secondary: "Créer un compte gratuit" (/auth/register).
Proof on hand: none real. Demonstration data (Julie M., 38 ans) is authored and labelled "Client fictif". Figures -30%/+22%/+2h are estimates: not used.
Confirmed facts usable: free up to 5 clients, 14-day trial, Solo/Pro/Cabinet limits from planAccess.js, data hosted in the EU (user confirmed), GDPR consent/export/deletion.
Must not feel: childish, classic-bank, AI template, cluttered.
Demo: two doors — "Ce que vous recevez" (pre-filled fictional client carnet, default) and "Ce que vit votre client" (the quiz in a phone frame). Priorities computed from weakest answers.

## Direction contract

THESIS: Each client gets a financial follow-up booklet: reference curves with a normal band, one point per meeting, dated entries and vigilance stamps. Refuses the dark gradient SaaS hero with a stat trio and three icon cards.
OWN-WORLD: Celadon card-stock (#cfe3da) as cover ground framing every page; inner pages a cool off-white (#f4f8f6), never cream. Ink navy #16324f for type and rules; band fills #a8d5c2; ochre index tab #f2c46d; brick stamp #d2552d for vigilance only; deep cover green #2f5d50. Alegreya Sans throughout, Black for display. Components: printed grids, dashed ledger rows, oval rubber stamps, intercalary tabs, a spine/gutter rule. No gradients, no blobs, no glass, no emoji, no pastels, no baby imagery.
STORY: The advisor understands the client answers before the meeting; believes the output is a usable meeting brief that also tracks progress over time; opens the example carnet, then creates a free account.
FIRST VIEWPORT: The booklet open as a two-page spread inside the celadon cover. Left page: small label, H1 "Le carnet de suivi financier de chacun de vos clients.", lede, primary button "Voir la fiche exemple", text link "Créer un compte gratuit", line "Gratuit jusqu'à 5 clients · Données hébergées dans l'UE". Right page: savings curve for fictional client over 3 meetings with reference band, ledger of 3 dated entries, VIGILANCE stamp; ochre tab "Fiche exemple" on the outer edge links to /demo.
FORM: Carnet de santé growth-curve booklet, adult rendition; position 5 on the ordered list; seed:210c51558f5e9a49. Signature interaction: on the demo, switching the client's meeting date redraws the curve point and ledger. Motion grammar: a single page-turn-like reveal of the right page on load, ease-out, disabled under prefers-reduced-motion.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
