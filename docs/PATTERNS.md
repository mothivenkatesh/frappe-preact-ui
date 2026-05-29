# PATTERNS.md

The positive patterns. The opposite of GUARDRAILS.md. Each pattern is a known-good composition you can copy into a new screen and know it works.

---

## 1. Narrative-paragraph hero

**When.** Any page that has data and a story. Replaces the conventional "title + 3 KPI tiles" hero.

**Why.** Tells the reader the finding before any chart. Steals from upidashboard.in editorial style.

**Shape.**

```tsx
<div class="glass-card p-5">
  <p class="text-sm text-ink-gray-8 leading-relaxed">
    In {month}, India processed {volume} UPI transactions worth {value},
    {direction} {pct}% from last month. {extraSentence}.
  </p>
</div>
```

**Rules.**
- One paragraph. No bullets, no tiles.
- Synthesise dynamically from data; do not hand-write per month.
- Lead with the headline number, not the methodology.
- Hedge with "directional" or "based on partial coverage" when data is thin.

---

## 2. Story-rail leaderboard

**When.** Ranking N entities by a single metric where 2-3 of them are the story.

**Why.** Reader's eye lands on the leader and the laggard. Middle of the pack stays scannable but doesn't compete for attention.

**Shape.**

```
| # | logo + name | leading/shrinking badge | streak | metric | share |
```

**Rules.**
- Vivid color on story rows (rank #1, rank #last, optionally #2). Gray on the rest.
- Pill badges: `LEADING` (green tint) / `SHRINKING` (red tint, only when actually negative) / `MDR` (blue) / etc.
- Hover row to drill, click row to open detail panel.
- Currency right-aligned with `tabular-nums`.

---

## 3. Glass card with header + body + footer

**When.** Any self-contained block of content. The default surface.

**Shape.**

```tsx
<div class="glass-card overflow-hidden">
  <div class="px-5 py-4 border-b border-outline-gray-1 flex items-center justify-between">
    <div>
      <h2 class="text-sm font-medium text-ink-gray-9">{title}</h2>
      <p class="text-2xs text-ink-gray-5 mt-0.5">{subtitle}</p>
    </div>
    <span class="text-2xs text-ink-gray-5">{aside}</span>
  </div>
  <div class="p-5">{body}</div>
  <div class="px-5 py-3 border-t border-outline-gray-1 bg-surface-gray-1 text-2xs text-ink-gray-5 italic">
    {footnote}
  </div>
</div>
```

**Rules.**
- Header + footer are optional. Body is required.
- One card style per page. Don't mix glass-card and plain bordered.

---

## 4. Period filter pill bar

**When.** Time range selection on any data view.

**Shape.**

```tsx
<div class="flex items-center gap-1 bg-surface-gray-1 border border-outline-gray-2 rounded-lg p-0.5">
  {PERIODS.map(p => (
    <button
      onClick={() => setPeriod(p.label)}
      class={period === p.label
        ? 'bg-surface-white text-ink-gray-9 shadow-sm border border-outline-gray-2 px-3 py-1 text-xs font-medium rounded'
        : 'text-ink-gray-6 hover:text-ink-gray-8 px-3 py-1 text-xs font-medium rounded'}
    >
      {p.label}
    </button>
  ))}
</div>
```

**Rules.**
- 3-5 options max. Hick's law.
- Active state = `bg-surface-white` with shadow. Inactive = ghost text.
- Default to the period where data is densest, not "all time".

---

## 5. Mobile drawer sidebar

**When.** Any app with a left sidebar that becomes unusable below `lg` (1024px).

**Shape.**

```tsx
<aside class={clsx(
  'flex flex-col bg-surface-menu-bar border-r border-outline-gray-1 h-screen z-40 transition-transform duration-200',
  'fixed inset-y-0 left-0 w-64',
  mobileOpen ? 'translate-x-0' : '-translate-x-full',
  'lg:static lg:translate-x-0 lg:w-52 lg:flex-shrink-0 lg:sticky lg:top-0 2xl:w-60'
)}>
  ...
</aside>
```

Plus a hamburger top-bar on mobile that toggles `mobileOpen`. Plus a backdrop (`lg:hidden fixed inset-0 z-30 bg-black/40`) that closes the drawer when tapped.

**Rules.**
- Width: `w-64` in drawer mode (touch targets), `w-52` static, `w-60` at 2xl.
- Click outside, link click, and explicit close button all close the drawer.
- `transition-transform duration-200` is the right tempo. Faster feels broken, slower feels slow.

---

## 6. Spotlight-anchored guided tour

**When.** First-time user onboarding for any non-trivial dashboard.

**Shape.**
- A `position: fixed` spotlight div with `box-shadow: 0 0 0 9999px rgba(15,23,42,0.55)` and `border: 2px solid rgb(59,130,246)` framing a `data-tour="..."` target.
- A tooltip card next to the target with an arrow.
- Next / Back / Skip controls. Arrow keys advance. Esc closes.

**Rules.**
- Auto-open on first visit, localStorage flag so it never re-fires.
- Re-openable from a sidebar link.
- 5-8 steps max. Welcome + 4-6 anchored steps + done.
- Each anchored step targets a `data-tour="<name>"` attribute, not a class selector. Class selectors break when styles change.

---

## 7. Glossary chip (InfoChip)

**When.** Page uses domain vocabulary the new visitor may not know.

**Shape.**
- A small `?` button inline next to the term.
- Hover reveals a tooltip with the short definition. Click pins it and reveals the longer explainer if one exists.
- Backed by a central glossary file: `Record<string, { term, short, long? }>`.

**Rules.**
- Place at first occurrence per page, not every occurrence.
- Definition is 1-2 sentences max. Longer goes in `long` (click-to-reveal).
- Don't use chips inside chart axis labels. The chart canvas blocks them.

---

## 8. Feedback modal in the layout shell

**When.** Any public-ish surface where you want signal from real users.

**Shape.**
- A "Share feedback" link in the sidebar footer.
- Layout-level modal with autoFocus on the textarea.
- Honeypot field, char counter, page-context auto-capture.
- mailto: pipe with a one-const swap to Formspree / Web3Forms / your webhook.

**Rules.**
- Place the entry point in the sidebar footer next to credit / source links, not as a floating FAB. Lower chrome.
- Auto-capture pathname + viewport + ISO timestamp + app name. Disclose what's captured before submit.
- Esc, backdrop click, and explicit Cancel all close.

---

## 9. Right-side detail panel (CRM-style)

**When.** A list / thread plus a "selected entity" detail view.

**Shape.**
- Three columns: left sidebar nav, middle workspace (chat / list / activity), right panel.
- Right panel stacks cards: identity / status / contacts / details / activity.
- Each card has a header with optional edit pencil; body is a list of key-value rows.

**Rules.**
- Right panel max-width 360-420px. Wider becomes its own page.
- Stack order: identity (logo + name + status) first, then most-used data, then less.
- Each detail row is hover-editable. Placeholder for empty.

---

## 10. Source-attribution badge

**When.** Data comes from multiple sources with different freshness or trust.

**Shape.**

```tsx
<span class={badgeClass}>
  {source === 'live' ? 'NPCI live' : 'CKAN'}
</span>
```

Different background per source. Footnote below the table explaining what each source means.

**Rules.**
- Always at row level. Never assume the user knows which source covers which months.
- Live sources get a warm tint (`surface-amber-1`). Historical / cached gets neutral (`surface-gray-2`).
- Pair with a footnote on the table or chart.

---

## How to add to this file

When a composition pattern appears 3+ times across your projects, write it here. Each entry needs: When (the trigger), Why (the rationale), Shape (the actual code or wireframe), Rules (the do-not-deviate notes).

When a guardrail in GUARDRAILS.md is broken on purpose and the result is good, document the exception here. The pattern becomes the sanctioned override.
