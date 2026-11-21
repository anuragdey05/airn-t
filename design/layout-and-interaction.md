# Layout and interaction

Status: mobile priority is approved; compositions and interaction choices are pending.

## Required mobile information discipline

Every screen must serve one clear task. Show only the information necessary to complete or understand that task. Give each visible element a specific purpose; do not add metrics, explanatory text, controls, or decorative cards merely because space is available. Preserve the app's full functionality through clearly labelled expansions, linked detail pages, or Explore. Essential context such as exposure assumptions, units, loading/errors, and data limitations must remain discoverable and must not be sacrificed to visual simplicity.

Avoid multiple expanded detail sections by default. Keep one clear primary action per state, readable type and comfortable touch targets; never shrink text or controls to fit more content. Validate the initial mobile viewport and the full scroll for hierarchy and crowding before seeking approval. Exact screen compositions remain subject to user review.

## Approved comparison direction

## Approved exposure trends

## Approved smoking economics

Keep smoking economics supplementary under Explore, separate from the main air-quality result and cigarette costs. Lead with current exposure and an Add one cigarette interaction that animates the comparison. Show a short explanation of the model output; make behavioral settings, curves, equations, and assumptions expandable. Link to the relevant science. Proposed page title: What changes with one more cigarette? Clearly identify the feature as model exploration, not a personalized recommendation to smoke. Preserve existing model functionality; avoid presenting its score as a validated prediction of an individual's behavior.

Show one chart of cigarette equivalents over time. Clearly distinguish past readings from forecasts. Tapping a day reveals its value and supporting details; provide equivalent keyboard access. Put exposure assumptions and the full data table in expandable sections. Link to the separate cigarette-cost page rather than adding financial results to trends. Preserve source and measurement context, and show an honest empty/error state when timeline data is unavailable.

Preselect the current city and allow choosing a second city. Use identical exposure settings for both. On mobile, stack concise city summaries, then show one clear comparison sentence. Show supporting pollution readings and measurement periods concisely; put additional financial equivalents and model explanations behind expansions. Global rankings are secondary rather than competing with the initial comparison.

## Required opening animation

Opening trigger approved 2026-11-21: after the globe and location reveal, present the closed city-edition pack and wait for an explicit tap. Use a visible invitation such as `Tap to open your air` (final copy pending). Do not print the cigarette-equivalent result on the closed pack before opening; reveal it with the opening animation. Make the pack an accessible button with keyboard activation and a comfortable touch target. Trigger once per activation and prevent repeated taps from restarting an in-progress opening. Do not auto-open on a timer. Reduced-motion users retain the same deliberate activation, with simplified motion. This supersedes earlier notes that the opening trigger remains pending.

The cigarette box opening must appear at the beginning of the experience. The user explicitly requires preserving this animation; simplifying the interface must not remove it, replace it with a static pack, or hide it on a secondary page. Review the opening motion in context with the mobile entry screen. Exact timing, its relationship to data loading, and reduced-motion treatment remain to be agreed.

## Mobile-first scope

## Location and globe direction

## Approved initial result flow

Approved default profile (2026-11-20): 8 hours outside, light walking / errands, no indoor purifier. Display these as editable assumptions, not detected habits. Reset to default restores these values. This supersedes earlier notes saying exact defaults await approval.

Show the initial cigarette equivalent using a clearly labelled default exposure profile. Do not insert an hours-outside questionnaire before the first result. Keep Adjust exposure available afterward. The user approved this recommendation; exact hours, activity, and filtration defaults are not yet approved. Do not hide those assumptions or imply the result measures the visitor's actual behavior.

Approved exposure interaction: a mobile bottom sheet with an hours-outside slider, plain-language outdoor activity choices, and an indoor filtration toggle with a short explanation. Update the estimate as settings change. Done closes the sheet; Reset to default restores the starting profile. Keep behavioral-model settings on the smoking-economics page. Exact control styling and default values remain pending.

The user selected a three-dimensional globe that feels interactive for the location-loading experience. The sequence discussed is: explain location access with a manual-city alternative, request browser permission after a user action, turn the globe toward the approximate region, show the resolved location, then reveal the city-edition pack. Preserve the full box-opening animation.

Actual drag interaction, the exact globe rendering, timing, and the trigger for opening the pack remain pending. Tap-to-open after the globe reveal was recommended but has not been explicitly selected. Do not add artificial loading delays or block city search behind location access. Include denied-permission, failed-data, and reduced-motion paths.

Design and review the entry, search, loading, result, and exposure-adjustment states together. Then review comparison, explanation, trends, smoking economics, and sharing. Desktop should follow the approved mobile hierarchy.

## Proposals to review

| Area | Proposal | Status |
| --- | --- | --- |
| Main composition | One column with a pack focal point | Pending |
| Entry | City and exposure duration with one primary action | Pending |
| Result | Same composition, clear equivalent and exposure context | Pending |
| Navigation | Quiet access to main and secondary experiences | Pending |
| Detailed settings | Reveal when needed; bottom sheet is one option | Pending |
| Explanation | Summary, personal calculation, assumptions, literature | Pending |
| Comparison | Carry shared exposure assumptions into both cities | Pending |
| Motion | Preserve the cigarette-box opening at the beginning; surrounding motion remains to be reviewed | Opening required; execution pending |
| Desktop | Expand spacing and composition without adding information overload | Pending |

## Visual decisions still open

- Pack geometry, material, colour, scale, branding, and closed/open states.
- Wordmark placement and header treatment.
- Page width, spacing scale, corner radii, borders, and shadows.
- Navigation location and exact page grouping.
- Input styling, button hierarchy, result presentation, and chart styling.
- Animation timing, replay controls, continuous motion, and reduced-motion behavior.

## Review requirements

## Approved navigation grouping

Placement approved 2026-11-21: use a compact mobile bottom tab bar with buttons for Your air, Explore, and The science. Show one destination at a time and indicate the active tab. Keep the bar clear of device safe areas and reserve content space so it never covers controls. Retain the earlier decision to show navigation after the opening experience. Direct contextual actions may open relevant details without repeating a full navigation menu in the page body.

## Approved science-page hierarchy

Keep the initial view minimal. Present the personal calculation, model explanation, assumptions and limits, then research and documentation. Why this number? links directly to the visitor's calculation. Provide expandable explanations for individual research papers, equations, and model documentation. Each paper should explain what it contributes, how the app uses it, and link to its source. Separate measured inputs, published findings, and the app's own modeling assumptions. Exact research summaries require source verification before implementation. Expandable controls must support touch and keyboard and communicate expanded state.

| Destination | Content |
| --- | --- |
| Your air | Pack, result, exposure adjustments, sharing |
| Explore | Dedicated pages for city comparison, global rankings, exposure trends, cigarette costs, and smoking economics |
| The science | Personal calculation, recommendation logic, assumptions, limitations, and research literature |

The cigarette-cost page includes pack-price settings and weekly, monthly, annual, and longer-term financial equivalents, labelled as the price of an equivalent quantity rather than actual spending. Smoking economics remains separate from costs. Keep direct result-screen links to comparison and the personal calculation. Navigation appears after the opening experience. Exact navigation styling remains pending.

- Present mobile entry and result compositions before extending the design.
- Include touch targets, keyboard focus, safe areas, and readable text.
- Include no-result search, network failure, unavailable location, and stale/fallback data states.
- Check long city names, fractional quantities, and quantities above one pack.
- Keep source, measurement period, and assumptions accessible.
- Preserve unrelated existing pack edits during later implementation.
