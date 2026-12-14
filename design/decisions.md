# Decision record

## Approved requirements

| Requirement | Evidence |
| --- | --- |
| Mobile-first priority | User: “prioritize mobile” |
| Retain all functionality with less information overload | User requested concise, intentional access and allowed different pages |
| Air in cigarette terms is primary | User selected exploring the air in cigarette terms |
| Smoking economics is supplementary | User explicitly described it as supplementary |
| Collaborative design approval before implementation | User requested a Markdown folder and to be asked before decisions |
| Preserve opening animation | User requires the cigarette box opening at the beginning; do not compromise it in the UI |

## Awaiting approval

- Exact palette within the approved light direction.
- Apercu Mono role assignments, licensing, weights, sizes, and wordmark treatment; any supporting family requires approval.
- Pack art direction and animation execution; the opening animation itself is required.
- Page structure, labels, navigation, and layouts.
- Spacing, component shapes, controls, and chart treatment.
- Final design and authorization to implement.

## Approval log

| Date | Decision | Scope |
| --- | --- | --- |
| 2026-12-14 | FAQ moved to its own page | User: “faq not on the landing page, have it as a separate page”. Supersedes the same-day welcome-screen placement. Static page at `/faq/` with the same paper styling and content (AQI table visible, questions collapsed); the welcome screen keeps only a small “How it works & FAQ” text link. |
| 2026-12-14 | Search content section approved and authorized | "How many cigarettes is your air?" below the fold on the welcome screen only: one visible paragraph, collapsed AQI table, six collapsed FAQ rows matching the FAQ structured data, closing line "Satire with sources, not medical advice." Existing paper.css tokens and patterns only. See [seo-content.md](seo-content.md). |
| 2026-11-21 | Bottom tab navigation selected | Compact bottom bar with buttons for Your air, Explore, and The science. Switch the active screen rather than stacking destinations or repeating full navigation in the content. |
| 2026-11-21 | Revised pack sample approved | User accepted the focused pack motion/typography sample; carry its paper-and-charcoal construction, restrained typography, depth, rear-hinged opening, and cigarette movement into the connected preview. Sample data remains illustrative. |
| 2026-11-21 | Space Mono approved | Free replacement for Apercu Mono; self-host Regular and Bold from Google Fonts with the OFL licence. Supersedes previous Apercu Mono selection. |
| 2026-11-21 | Deliberate tap-to-open approved | After the globe and location reveal, show the closed city-edition pack. Wait for an explicit tap before playing the full opening animation and revealing the result; no automatic opening. |
| 2026-11-20 | Initial exposure defaults approved | 8 hours outside, light walking / errands, no indoor purifier. Label these as editable assumptions beneath the initial result. |
| 2026-11-20 | Square and Story exports approved | Square PNG 1080 × 1080 and portrait Story PNG 1080 × 1920; image preview with Share image and Save image, Copy link separately, printing optional. |
| 2026-11-20 | Social-ready image export required | Share result as an image suitable for social media and provide a direct Save image action. Printing alone is insufficient; retain it only as an optional extra. Exact image formats and compositions pending review. |
| 2026-11-20 | Smoking-economics structure approved | Supplementary Explore page, proposed title “What changes with one more cigarette?”, current exposure plus an Add one cigarette interaction, brief model output explanation, expandable behavioral settings/curves/equations/assumptions, and direct science links. Identify as model exploration, not a personalized instruction to smoke. |
| 2026-11-20 | Exposure trends structure approved | One cigarette-equivalent chart, distinct historical/forecast readings, tap-day details, expandable exposure assumptions and data table, and a link to costs instead of financial content on the trends screen. |
| 2026-11-20 | Cigarette-cost page approved provisionally | One result with Week/Month/Year switching, Month initially, editable USD pack price, expandable calculation and ten-year equivalent; revisit after visual review if needed. |
| 2026-11-19 | Minimal mobile information density required | Show only information needed for the current task. Use expandable sections, linked pages, or Explore for supplementary detail; preserve all functionality without crowding screens. |
| 2026-11-19 | City comparison approach approved | Current city preselected; choose a second city; shared exposure settings; stacked mobile city summaries and one comparison sentence. Supplementary financial/model details expandable; rankings secondary. |
| 2026-11-19 | Minimal science page with expandable depth approved | Personal calculation, model explanation, assumptions and limits, research papers, and documentation. Keep summaries short; expand equations, paper explanations, and technical documentation on demand. |
| 2026-11-19 | Three mobile navigation destinations approved | Your air; Explore; The science. Explore includes dedicated city comparison, rankings, trends, cigarette-cost, and smoking-economics pages. The science covers personal calculation, recommendation logic, assumptions, limitations, and literature. |
| 2026-11-19 | Exposure bottom sheet approved | Hours-outside slider, outdoor activity choices, indoor filtration toggle, updating estimate, Done and Reset to default; behavioral settings remain on the smoking-economics page |
| 2026-11-19 | Show result using a clearly labelled default exposure profile | No hours-outside question before the initial result; offer Adjust exposure afterward. Exact defaults require review. |
| 2026-11-19 | Three-dimensional globe direction selected | Interactive-feeling globe during location resolution, rotating toward the approximate region before the location and pack reveal; exact interaction and opening trigger remain pending |
| 2026-11-19 | Paper and charcoal city-edition direction approved | Predominantly paper-coloured pack, charcoal controls, city-specific printing, tiny ember-red accent; exact component styling and layout still subject to review |
| 2026-11-19 | Minimal and playful | A simple interface with personality in the pack and small details |
| 2026-11-19 | Light theme | Explore a light canvas with dark text; exact colours remain pending |
| 2026-11-19 | Compare typography specimens | Present actual font pairings before selecting fonts |
| 2026-11-19 | Space Grotesk preferred | Starting direction from the first three specimens; final role assignments remain pending |
| 2026-11-19 | More artistic, pointy, scribbly lettering | Explore further specimens before choosing expressive type |
| 2026-11-19 | Opening cigarette-box animation required | Preserve it at the beginning of the mobile-first experience |
| 2026-11-19 | Apercu Mono selected | User: “let's run with this font” after identification of the reference font; supersedes the earlier Space Grotesk preference |

These choices authorize design exploration, not app implementation. Record subsequent explicit selections here; do not infer approval from an unanswered proposal.
