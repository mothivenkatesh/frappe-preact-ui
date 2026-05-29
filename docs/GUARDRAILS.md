# GUARDRAILS.md

The do-not list. Every rule below has a rationale. Read once, ship better, revisit when something feels off.

The rules trace lessons from real Frappe-styled Preact builds (india-payments-dashboard) plus the cf-web-design L01-L30 rule set. They are opinions, hedged to where they hold.

---

## 1. Color

Don't:

1. **Use raw hex anywhere outside `tokens/frappe-colors.json`.** Every color goes through a semantic token (`surface-*`, `outline-*`, `ink-*`). Raw hex in components breaks dark mode and locks the design to one palette.
2. **Mix card surface scales in the same row.** Pick `glass-card` or a plain bordered card and stay there. Mixed surfaces read as broken hierarchy.
3. **Invent a new color to "make it pop".** Hierarchy comes from weight, size, and density. New colors look like brand drift.
4. **Use the same accent for two unrelated meanings on one screen.** Blue for primary action and blue for an info badge is fine. Blue for primary action and blue for a status-needs-attention badge is not.
5. **Use red for non-error states.** Red is for losses, errors, and shrinking metrics only. Green is the same in reverse.
6. **Apply opacity to text-on-surface for "secondary" emphasis.** Use the next `ink-gray` step down. Opacity breaks contrast math.

## 2. Typography

Don't:

1. **Introduce a font size outside the configured scale** (`2xs`, `xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`). New sizes mean new rhythm.
2. **Use sizes larger than `2xl` for H1 inside a dashboard.** Dashboards are read at distance and at-a-glance, not centered for impact.
3. **Use uppercase for body text.** Eyebrows and category labels only.
4. **Use letter-spacing on body text.** It's tuned in the type scale already.
5. **Use font-weight 900.** 600 is the heaviest you need.
6. **Italicize for emphasis.** Use weight or color. Italics are reserved for footnotes and provenance ("source: NPCI live").

## 3. Spacing and layout

Don't:

1. **Use arbitrary padding values like `p-[18px]`.** Stick to the Tailwind scale.
2. **Stack different card paddings in the same column.** Pick `p-4` or `p-5` per section.
3. **Nest a `glass-card` inside a `glass-card`.** Reach for a divider or a sub-card pattern instead.
4. **Let any content cap above `max-w-[1800px]`.** Long line lengths kill scan-ability on wide monitors.
5. **Skip `mx-auto` on page roots.** Without it, content sticks to the sidebar on wide monitors.
6. **Use negative margins to fake alignment.** If alignment needs negative margins, the grid is wrong.

## 4. Components and anti-patterns

Don't:

1. **Use a raw `<button>` without a Button wrapper.** Hover, focus, and disabled states are easy to forget otherwise.
2. **Render a colored first-letter tile as an avatar fallback.** Use the neutral icon fallback. (Lesson from the india-payments-dashboard Brandfetch swap.)
3. **Stack modals.** If a modal needs to open another, redesign the flow.
4. **Put more than one primary action button in a card.** Primary action is singular per surface.
5. **Put a destructive dropdown in a long-list row without a confirm.** One-click destructive moves with no undo are an antipattern.
6. **Render a tooltip that needs scrolling.** Tooltip body ≤ 2 sentences. Anything longer is a popover.
7. **Use emoji as an information-bearing icon** for status, severity, or category. Emoji renders differently per OS and breaks density.
8. **Ship an icon-only button without `aria-label` or a tooltip.** Screen readers and new users both lose.

## 5. Charts and data viz

Don't:

1. **Use 3D charts.** Ever. Volume and height ambiguity wins every time.
2. **Use a dual y-axis without an explicit "two scales" disclosure** in the subtitle. Otherwise the reader assumes one scale and is misled.
3. **Truncate the y-axis to exaggerate small differences.** Either start at zero or label the baseline ("100 = start").
4. **Show 5+ lines at equal weight.** Pick 1-3 story lines, dim the rest.
5. **Skip end-of-line labels on the story lines.** The legend below is a fallback, not a primary read.
6. **Hide partial or lagged data with no annotation.** Mark the cutoff. "Cards data through Jan 2025" is a feature, not a footnote.
7. **Use cherry-picked time windows that start at a peak.** Default to the period where the rail has full data.
8. **Use rainbow palettes for ranking.** One accent for the leader, one for the loser, gray for the rest.

## 6. Microcopy

Don't:

1. **Lead a page with "Welcome to..." or "This is a dashboard for...".** Lead with the finding or the action.
2. **Use Title Case for body labels.** Sentence case throughout.
3. **Use "Click here" for links.** The link text is the action.
4. **Use unsigned percentages for deltas.** Always `+12%` or `-3%`, never `12%`.
5. **Use "etc." in informational copy.** List what matters or end the sentence.
6. **Use punctuation inside button labels.** "Save" not "Save."
7. **Use "easily" to describe a feature.** The user decides what's easy.
8. **Apologize in microcopy.** "Sorry, no data" → "No data this month".

## 7. Motion and interaction

Don't:

1. **Animate longer than 250ms for productivity UI.** 150-200ms is the sweet spot.
2. **Use spring or bounce easing.** Use `ease-out` for entrances, `ease-in-out` for state changes.
3. **Animate every chart re-render.** Animate the first paint, not subsequent updates.
4. **Use shimmer skeletons that loop forever.** Cap loading at ~10s before showing an error state.
5. **Use hover-only actions on touch surfaces.** Every hover-revealed action needs a tap equivalent.
6. **Put a destructive action behind a hover-only menu.** Destructive actions need a confirmed click path.

## 8. Accessibility

Don't:

1. **Ship a colored badge below 4.5:1 contrast** against its background. Run the contrast check before shipping new pill colors.
2. **Use color alone to indicate state.** Pair color with text, icon, or position.
3. **Use a focus-visible outline lighter than `outline-blue-2`.** Keyboard users need it loud.
4. **Build an interactive component without keyboard support** (Enter, Space, arrow keys, Escape).
5. **Trap focus in a modal without an Escape handler.** Always provide an explicit close.
6. **Skip the `aria-label` on icon-only buttons.**

## 9. Density and rhythm

Don't:

1. **Cram 5 tiles plus a chart plus a table into one fold.** Single big card per fold.
2. **Use the same heading size for nested sections.** Step the type scale down at each nesting level.
3. **Use horizontal-rule dividers between sections inside a card.** Use space instead.
4. **Mix grid column counts within a single section** without a reason. If row 1 is `grid-cols-4`, row 2 should be too.
5. **Use auto-height rows with wildly different heights in a grid.** Stabilize with a `min-h`.

## 10. Dark mode

Don't:

1. **Use `bg-white` directly.** Use `bg-surface-white` so dark mode flips it.
2. **Use `text-gray-900`.** Use `text-ink-gray-9`.
3. **Use raw `border-gray-200`.** Use `border-outline-gray-1` or `2`.
4. **Set a different layout for dark mode.** Only colors flip; structure stays.
5. **Override theme colors per component** without going through the token system.

## 11. Data-domain specifics (carry-overs that hold across most data UIs)

Don't:

1. **Use Indian-format currency** (`₹3,50,500`) for international values. Indian format only when the source data is in INR.
2. **Show "0%" when the truth is "no data".** Use a dash and a coverage note.
3. **Compare YoY when current-year coverage is below 3 months.** Show the absolute value, suppress the YoY chip.
4. **Refer to a domain entity by its API key in user-facing copy.** "UPI" not `upi`, "CC eCommerce" not `ccecom`.

## 12. Web-style carry-overs from cf-web-design L01-L30

(These came out of cashfree.com clone reviews. Several apply to dashboards too.)

Don't:

1. **Use gradient text for headings.** Solid ink only.
2. **Use gradient top-accents on cards.** They date fast.
3. **Use lift-on-hover transforms** (`hover:-translate-y-1`). They look amateur in productivity UI.
4. **Skip `overflow-wrap: anywhere`** on long text inside flex children. Add `min-width: 0` on flex/grid children holding variable content.
5. **Mix dark sections with light sections** on the same page. Lavender / white only for editorial; surface-white only for productivity.

---

## How to use this list

Three sane defaults:

1. **Pre-ship pass.** Open this file before shipping a new screen. Scan section 1 (color) and section 5 (charts) at minimum.
2. **PR review reference.** Cite the rule number in PR comments. "GUARDRAILS §5.4: too many lines at equal weight."
3. **ESLint enforcement.** Many of these (color hex outside tokens, missing aria-label, raw `<button>`) are mechanically detectable. v0.2.0 of this package ships the ESLint preset that catches them at lint time.

## Updates

When a guardrail is broken on purpose and the result is good, flag it. Either the rule needs revision or the case needs documenting as a sanctioned exception in PATTERNS.md.
