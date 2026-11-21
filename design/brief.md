# Design brief

## Confirmed by the user

- Prioritize mobile; most visitors are expected to arrive on a phone.
- Make the experience intentional, concise, aesthetically considered, and easy to understand.
- Reduce the current sense of visual overload and brutalism.
- Retain all functionality; different pages can carry different tasks.
- Lead with understanding air pollution in cigarette terms.
- Visual mood: minimal and playful.
- Theme direction: light; exact colours require approval.
- Compare actual typography specimens before selecting fonts.
- Treat smoking economics as supplementary.
- Provide explanations of the science, literature, and how model outputs are produced.
- Include city comparison as a meaningful part of the experience.
- Use https://cig-index.vercel.app/ as a reference for the desired level of restraint and craft.
- Finalize design choices with the user in Markdown before implementation.

## Proposed structure — awaiting approval

| Surface | Visitor question | Proposed content |
| --- | --- | --- |
| Your air | What does my air mean in cigarette terms? | City, exposure inputs, pack, result, sharing |
| Behind the number | Why did I get this result? | Calculation, assumptions, limitations, literature |
| Compare | How does another city compare? | Shared exposure assumptions, city differences, rankings |
| Over time | How does exposure accumulate or change? | Trends and financial equivalents |
| Smoking economics | What changes with one additional cigarette? | Existing behavioral model, scenario controls, curves |

Page names, grouping, navigation, copy, and composition are not approved yet.

## Product facts and boundaries

- Distinguish air-quality data from exposure assumptions and behavioral-model outputs.
- Weather is not currently an input to the calculation. Any weather feature requires a separate specification and approval.
- Do not present a satirical behavioral score as a validated personal recommendation to smoke.
- Preserve existing calculations and features unless the user explicitly approves changes.

## Proposed acceptance criteria — awaiting approval

- A new visitor can identify the purpose and next action from the first mobile screen.
- The result explains its exposure period and assumptions without requiring a literature review.
- Deeper functionality remains findable through plainly named links.
- The main flow works with touch, keyboard, reduced motion, loading, errors, and long city names.
