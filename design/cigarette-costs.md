# Cigarette costs — proposed mobile design

Status: composition and interactions approved provisionally on 2026-11-20. The user is open to revisiting them after review. Approval covers a single period-switching result, Month initially, editable USD pack price, and collapsed calculation and ten-year details. Application implementation still requires authorization for the redesign.

## Purpose

Translate the current exposure estimate into the purchase-price equivalent of cigarettes. This is an analogy, not money actually spent, a medical bill, or a monetary estimate of health damage.

## Initial screen

1. Back to Explore and the title `Cigarette costs`.
2. Current city and a concise link to the shared exposure settings.
3. One monthly cost equivalent, with its equivalent number of packs as supporting text.
4. Short visible context: `The price of an equivalent quantity of cigarettes—not actual spending.`
5. A single `Week / Month / Year` period selector; selecting a period updates the same result instead of adding cards. Proposed initial period: Month.
6. `Pack price` with the current USD amount and an Edit action. Mark the seeded value as an estimate; retain user override.

Do not display placeholder amounts as actual data. Values come from the existing calculation and selected pack price. Use the existing 20-cigarette pack assumption and expose it in the explanation.

## Additional depth

- `How this is calculated` expands the cigarette quantity, division by 20, pack price, and period assumptions.
- `Longer-term equivalent` expands the existing ten-year extrapolation with a visible assumption that today's exposure and pack price remain constant. This is not a forecast.
- `View exposure trends` opens the separate trends page instead of inserting a chart into costs.
- Keep currency explicitly labelled USD to match the existing model. Local-currency conversion would be a separate feature requiring approval and verified rates.

## Behaviour and states

- Carry the active city and exposure profile across navigation.
- Edit price with a clearly labelled positive numeric input and Save/Cancel; invalid values get an inline explanation.
- Price changes affect cost equivalents, not the cigarette exposure estimate.
- Present the period choices as accessible buttons with a selected state and comfortable touch targets.
- Do not show a computed result until usable air-quality data exists; offer retry or city selection on failure.
- Identify manual simulation and fallback readings rather than presenting them as live measurements.

## Decisions requested

- Approve a single period-switching result rather than simultaneous weekly/monthly/yearly cards.
- Approve Month as the initial period.
- Approve keeping detailed math and the ten-year extrapolation collapsed.
