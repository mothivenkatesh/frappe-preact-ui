# frappe-preact-ui

Frappe Design System tokens + opinionated design guardrails for Preact apps. Drop the Tailwind preset into any project and inherit the full Frappe palette, semantic surface / outline / ink classes, font scale, border radii, shadows, and breakpoints.

Preact primitive components ship in v0.1.1 onwards.

## Why this exists

frappe-ui upstream ships Vue 3 components and Vue-flavoured tokens. Preact projects can't use those components directly. This package re-packages the tokens for Preact + Tailwind + Vite stacks and adds a guardrails document for things that should not happen in a Frappe-styled UI.

## Install

```bash
npm install --save-dev frappe-preact-ui
```

## Use

```js
// tailwind.config.cjs
const frappePreactUI = require('frappe-preact-ui/tailwind/preset')

module.exports = {
  presets: [frappePreactUI],
  content: ['./index.html', './src/**/*.{ts,tsx,jsx,js}'],
}
```

That's the whole install. Now in any Preact component:

```tsx
<div class="glass-card p-5 border border-outline-gray-1 bg-surface-white">
  <h2 class="text-sm font-semibold text-ink-gray-9">Hello Frappe</h2>
  <p class="text-xs text-ink-gray-6 mt-1">surface / outline / ink tokens just work.</p>
</div>
```

## What you get out of the box

| Capability | Class names |
|---|---|
| Background tokens | `bg-surface-white`, `bg-surface-gray-1/2/3`, `bg-surface-blue-1/2`, `bg-surface-green-1/2`, `bg-surface-red-1/2`, `bg-surface-amber-1/2`, etc. |
| Border tokens | `border-outline-gray-1/2/3`, `border-outline-blue-1`, `border-outline-green-1`, `border-outline-red-1`, `border-outline-amber-1` |
| Text tokens | `text-ink-gray-4/5/6/7/8/9`, `text-ink-blue-2/3`, `text-ink-green-2`, `text-ink-red-3`, `text-ink-amber-2` |
| Border radii | `rounded-sm / DEFAULT / md / lg / xl / 2xl / full` |
| Shadow scale | `shadow-sm / DEFAULT / md / lg / xl / 2xl` |
| Font sizes | `text-2xs / xs / sm / base / lg / xl / 2xl / 3xl` (tuned for productivity UI) |
| Breakpoints | `sm:640` `md:768` `lg:1024` `xl:1280` `2xl:1536` `3xl:1920` |
| Dark mode | `data-theme="dark"` flips every surface / outline / ink token automatically |

## Read this before designing

The design system is half the story. Read [docs/GUARDRAILS.md](./docs/GUARDRAILS.md) before you ship anything. It lists every concrete anti-pattern (no first-letter avatar fallbacks, no 3D charts, no axis truncation, no nested cards, no five lines at equal weight, no spring easing in productivity UI, etc.) with the rationale per rule.

Companion reading: [docs/PATTERNS.md](./docs/PATTERNS.md) for the positive patterns (narrative hero, leaderboard, mobile drawer, glass-card composition).

## What's coming

| Version | Adds |
|---|---|
| v0.1.0 (this release) | Tokens + Tailwind preset + GUARDRAILS.md + PATTERNS.md |
| v0.1.1 | Checkbox, Toggle, Select primitives |
| v0.1.2 | Avatar, AvatarStack, ChatBubble |
| v0.1.3 | InlineEdit row, Collapsible section |
| v0.2.0 | ESLint preset that enforces the guardrails |

## License

MIT. The frappe-colors.json tokens trace upstream to frappe-ui (MIT, github.com/frappe/frappe-ui).
