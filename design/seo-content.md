# Search content section

Status: built 2026-12-14 as a separate page at `/faq/` (`faq/index.html`), at the user’s direction; the welcome screen only links to it. The welcome-screen placement below is superseded. Preview: [seo-section-preview.html](../seo-section-preview.html) (open it through `npm run dev` at `/seo-section-preview.html` so the fonts load).

## Problem

Google renders the app before indexing it. Without location access it sees the welcome screen: one heading ("What’s in your air?"), one sentence, 28 words in all, and no search terms. The crawlable fallback in `index.html` (AQI table and FAQ) is replaced when React mounts. As of 2026-12-14, `site:airn-t.vercel.app` returns no results.

## Proposal

Add a short "How many cigarettes is your air?" section below the fold on the welcome screen only.

- One visible heading and one short paragraph explaining the 22 µg/m³ rule.
- A collapsed "AQI to cigarettes per day" row containing the reference table.
- A "Questions" heading and six collapsed question rows. The answers match the FAQ structured data in `index.html` word for word.
- A closing line: "Satire with sources, not medical advice."

Collapsed rows keep to the minimal-density rule (2026-11-19); search engines still index their text.

## Design constraints kept

- The globe, location flow, pack and tap-to-open animation are unchanged.
- No new colours, fonts or components: it uses `--ink`, `--muted`, `--rule`, Space Mono, the `.page h2` size and the existing `details`/`summary` rule-line pattern from `src/paper.css`.
- Headings are semantic (`h2`, with `h3` inside `summary`) so the questions read as headings to crawlers.

## Decisions needed

| Question | Recommendation |
| --- | --- |
| Approve the section at all | Yes. It is the largest remaining SEO gap. |
| Placement: welcome screen or The science | Welcome screen. It is what crawlers render; The science needs a located city. |
| Table open or collapsed by default | Collapsed, for density. |
| Closing line wording | "Satire with sources, not medical advice." |
| Authorize implementation in `src/App.tsx` | Approved 2026-12-14. |

Approved by the user on 2026-12-14 ("Approve and build"); recorded in [decisions.md](decisions.md).
