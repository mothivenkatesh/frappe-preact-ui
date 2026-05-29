# Changelog

All notable changes to `frappe-preact-ui` are documented here. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versioning is semver.

## [0.1.0] — 2026-05-29

### Added
- Frappe Design System color tokens at `tokens/frappe-colors.json` (light + dark mode variants for surface / outline / ink categories, raw color shades 50-900 across gray / blue / green / red / amber / purple / orange / pink / yellow / cyan / sky / lime / emerald).
- Tailwind plugin at `tailwind/plugin.cjs` that emits CSS variables and exposes semantic color builders.
- Tailwind preset at `tailwind/preset.cjs` ready to drop into any project's `tailwind.config.cjs` via `presets: [require('frappe-preact-ui')]`.
- Breakpoint scale through `3xl` (1920px) so wide-monitor layouts are respected by default.
- Font size scale tuned for productivity / data UI (2xs through 3xl with calibrated line-height and letter-spacing).
- Border radius scale and 6-step shadow scale.
- `docs/GUARDRAILS.md` — the do-not list across color, type, spacing, components, charts, microcopy, motion, accessibility, density, dark mode, data-domain, and web-style carry-overs.
- `docs/PATTERNS.md` — 10 known-good compositions (narrative hero, story-rail leaderboard, glass card, period filter, mobile drawer, guided tour, glossary chip, feedback modal, right-side detail panel, source-attribution badge).

### Notes
- Tokens are lifted from the india-payments-dashboard build (2026-05-29). Provenance traces upstream to frappe-ui (MIT, github.com/frappe/frappe-ui).
- No Preact components ship in 0.1.0. Primitives (Checkbox, Toggle, Select, Avatar, ChatBubble, InlineEdit) come in 0.1.1 onwards per the README roadmap.

## [Unreleased]

### Planned for 0.1.1
- Checkbox primitive
- Toggle primitive
- Select / Dropdown primitive

### Planned for 0.1.2
- Avatar primitive
- AvatarStack primitive
- ChatBubble primitive (left / right aligned, timestamp, read receipts, attachment slot)

### Planned for 0.1.3
- InlineEdit row primitive
- Collapsible section primitive

### Planned for 0.2.0
- ESLint preset that enforces the mechanically-detectable guardrails (raw color hex, missing aria-label, raw button without wrapper, etc.).
