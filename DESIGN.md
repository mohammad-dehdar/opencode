# DESIGN.md — todo-app Design System

Read this before writing any component, CSS, or class.
This is the single source of truth. Do not invent values.

---

## 0. Stack Constraints (from project setup)

- **Tailwind CSS v4** — config is CSS-first via `@theme inline` inside `globals.css`.
  There is NO `tailwind.config.ts`. Do not create one.
- **shadcn/ui** — new-york style, neutral base, CSS variables enabled.
- **Dark mode** — `next-themes`, class-based, default: dark.
- **Fonts** — Geist Sans + Geist Mono via `next/font/google`.
- **Icons** — Lucide React only.
- **cn()** — from `@/lib/utils` (clsx + tailwind-merge).

---

## 1. Design Direction

**Aesthetic:** Minimal + sharp. Linear/Notion-inspired. Dark-first.
**Personality:** Focused, calm, zero decoration.
**Rule:** If an element has no function, remove it.

---

## 2. Color System — oklch

All colors use **oklch** for perceptual uniformity and wide-gamut support.
Format: `oklch(L C H)` — Lightness 0–1, Chroma 0–0.4, Hue 0–360.

### Token Reference

```
/* ── Neutrals ─────────────────────────────── */
--color-neutral-50:   oklch(0.98 0.002 247)
--color-neutral-100:  oklch(0.95 0.003 247)
--color-neutral-200:  oklch(0.90 0.004 247)
--color-neutral-300:  oklch(0.82 0.005 247)
--color-neutral-400:  oklch(0.65 0.008 247)
--color-neutral-500:  oklch(0.50 0.010 247)
--color-neutral-600:  oklch(0.38 0.008 247)
--color-neutral-700:  oklch(0.26 0.006 247)
--color-neutral-800:  oklch(0.18 0.005 247)
--color-neutral-900:  oklch(0.12 0.004 247)
--color-neutral-950:  oklch(0.08 0.003 247)

/* ── Primary (Blue) ────────────────────────── */
--color-primary-300:  oklch(0.75 0.14 258)
--color-primary-400:  oklch(0.65 0.17 258)
--color-primary-500:  oklch(0.55 0.20 258)   /* base */
--color-primary-600:  oklch(0.48 0.19 258)
--color-primary-700:  oklch(0.40 0.17 258)

/* ── Danger (Red) ──────────────────────────── */
--color-danger-400:   oklch(0.65 0.19 25)
--color-danger-500:   oklch(0.55 0.21 25)    /* base */
--color-danger-600:   oklch(0.47 0.19 25)

/* ── Success (Green) ───────────────────────── */
--color-success-400:  oklch(0.68 0.17 145)
--color-success-500:  oklch(0.58 0.19 145)   /* base */
```

---

## 3. Semantic Tokens → globals.css

All semantic tokens live inside `globals.css` using `@theme inline`.
Copy this block exactly into `src/app/globals.css`:

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  /* ── Radius ───────────────────────────── */
  --radius-sm:  calc(var(--radius) - 4px);
  --radius-md:  calc(var(--radius) - 2px);
  --radius-lg:  var(--radius);
  --radius-xl:  calc(var(--radius) + 4px);

  /* ── Semantic color aliases ───────────── */
  --color-background:         var(--background);
  --color-background-subtle:  var(--background-subtle);
  --color-foreground:         var(--foreground);
  --color-foreground-muted:   var(--foreground-muted);
  --color-surface:            var(--surface);
  --color-surface-hover:      var(--surface-hover);
  --color-border:             var(--border);
  --color-border-subtle:      var(--border-subtle);
  --color-accent:             var(--accent);
  --color-accent-hover:       var(--accent-hover);
  --color-accent-foreground:  var(--accent-foreground);
  --color-danger:             var(--danger);
  --color-danger-foreground:  var(--danger-foreground);
  --color-success:            var(--success);
  --color-ring:               var(--ring);
}

/* ── Light mode ─────────────────────────────── */
:root {
  --radius: 0.5rem;

  --background:         oklch(0.98 0.002 247);
  --background-subtle:  oklch(0.94 0.003 247);
  --foreground:         oklch(0.12 0.004 247);
  --foreground-muted:   oklch(0.50 0.010 247);

  --surface:            oklch(1.00 0 0);
  --surface-hover:      oklch(0.96 0.002 247);
  --border:             oklch(0.88 0.004 247);
  --border-subtle:      oklch(0.93 0.003 247);

  --accent:             oklch(0.55 0.20 258);
  --accent-hover:       oklch(0.48 0.19 258);
  --accent-foreground:  oklch(1.00 0 0);

  --danger:             oklch(0.55 0.21 25);
  --danger-foreground:  oklch(1.00 0 0);

  --success:            oklch(0.58 0.19 145);

  --ring:               oklch(0.55 0.20 258);
}

/* ── Dark mode (default) ────────────────────── */
.dark {
  --background:         oklch(0.13 0.004 247);
  --background-subtle:  oklch(0.17 0.005 247);
  --foreground:         oklch(0.95 0.002 247);
  --foreground-muted:   oklch(0.55 0.008 247);

  --surface:            oklch(0.17 0.005 247);
  --surface-hover:      oklch(0.21 0.006 247);
  --border:             oklch(0.26 0.006 247);
  --border-subtle:      oklch(0.22 0.005 247);

  --accent:             oklch(0.62 0.20 258);
  --accent-hover:       oklch(0.70 0.18 258);
  --accent-foreground:  oklch(1.00 0 0);

  --danger:             oklch(0.65 0.19 25);
  --danger-foreground:  oklch(1.00 0 0);

  --success:            oklch(0.68 0.17 145);

  --ring:               oklch(0.62 0.20 258);
}

/* ── Base styles ────────────────────────────── */
* {
  border-color: var(--border);
}

body {
  background-color: var(--background);
  color: var(--foreground);
  font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
  -webkit-font-smoothing: antialiased;
}
```

---

## 4. Typography

**Sans:** Geist Sans — loaded via `next/font/google`, applied on `<body>`
**Mono:** Geist Mono — numbers, counts, IDs only

### Scale (strict — use only these)

| Role          | Tailwind class                            | Where                     |
|---------------|-------------------------------------------|---------------------------|
| App title     | `text-lg font-semibold tracking-tight`    | Header                    |
| Label         | `text-sm font-medium`                     | Section headers           |
| Body          | `text-sm`                                 | Todo text, input          |
| Muted         | `text-sm text-foreground-muted`           | Hints, placeholders       |
| Caption/count | `text-xs font-mono text-foreground-muted` | "3 remaining", counters   |

**Never use** `text-xl` or larger in the todo UI.
**Never use** `font-bold` — max is `font-semibold`.

---

## 5. Spacing

All spacing is multiples of 4px. Keep it compact.

| Context             | Token         |
|---------------------|---------------|
| Page horizontal pad | `px-4`        |
| Page max-width      | `max-w-2xl`   |
| Section gap         | `space-y-6`   |
| Card padding        | `p-4`         |
| Todo item padding   | `px-3 py-2.5` |
| Input height        | `h-9`         |
| Button height       | `h-9`         |
| Icon size           | `size-4`      |
| Icon button size    | `size-8`      |

---

## 6. Border Radius

```
Cards, inputs, dropdowns  →  rounded-lg   (--radius = 0.5rem)
Buttons, badges           →  rounded-md   (0.375rem)
Checkboxes, small chips   →  rounded-sm   (0.25rem)
```

Never use `rounded-full` except for avatar/indicator dots.

---

## 7. Shadows

Dark mode has no shadows — border does the visual work.

```
Light hover:  shadow-sm
Dark hover:   shadow-none  (border-border is enough)
Transition:   transition-shadow duration-150
```

---

## 8. Component Specs

### Button variants

```
default:      bg-accent text-accent-foreground hover:bg-accent-hover
ghost:        bg-transparent hover:bg-surface-hover text-foreground-muted hover:text-foreground
destructive:  bg-transparent hover:bg-danger/10 text-danger
```

All buttons: `h-9 rounded-md text-sm font-medium transition-colors duration-150 cursor-pointer`
Icon-only buttons: `size-8 p-0 rounded-md` (ghost variant)

### Input

```
h-9 w-full rounded-lg border border-border bg-surface px-3 text-sm
text-foreground placeholder:text-foreground-muted
focus:outline-none focus:ring-1 focus:ring-ring
transition-colors duration-150
disabled:opacity-50 disabled:cursor-not-allowed
```

Error state: `border-danger focus:ring-danger`

### TodoItem

```
Container:
  flex items-center gap-3 px-3 py-2.5
  border-b border-border-subtle last:border-b-0
  group hover:bg-surface-hover transition-colors duration-150

Checkbox:    size-4 rounded-sm  (shadcn Checkbox, accent color)

Text (active):     text-sm text-foreground
Text (completed):  text-sm text-foreground-muted line-through
                   transition: line-through duration-200

Delete button:
  opacity-0 group-hover:opacity-100
  transition-opacity duration-150
  icon button, destructive variant
  aria-label="Delete todo"
```

### Card / List wrapper

```
bg-surface border border-border rounded-lg overflow-hidden
```

### Badge / Count chip

```
inline-flex items-center
text-xs font-mono text-foreground-muted
bg-background-subtle
px-1.5 py-0.5 rounded-sm
```

### EmptyState

```
py-16 flex flex-col items-center gap-3 text-center
Icon:  size-8 text-foreground-muted
Text:  text-sm text-foreground-muted
```

### Header

```
sticky top-0 z-10
border-b border-border
bg-background/80 backdrop-blur-sm
px-4 h-12 flex items-center justify-between
```

---

## 9. Transitions (strict)

```
duration-150  →  color, bg, border, opacity, shadow
duration-200  →  text decorations (line-through on complete)
duration-300  →  layout shifts only if needed
```

No keyframe animations in UI. Loading skeleton only: `animate-pulse`.
No `animate-bounce`, `animate-spin` outside loading states.

---

## 10. Dark Mode — Implementation

Dark is the default. `next-themes` handles the toggle.

```tsx
// layout.tsx
import { ThemeProvider } from 'next-themes'

<ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
  {children}
</ThemeProvider>
```

```tsx
// Header: ThemeToggle
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
// Toggle between 'dark' and 'light'
```

```tsx
// layout.tsx <html> tag
<html lang="en" suppressHydrationWarning>
```

`suppressHydrationWarning` is required with next-themes — do not remove it.

---

## 11. Accessibility

- Focus ring: `focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring`
- Icon-only buttons: must have `aria-label`
- Checkbox: must have visible or `sr-only` label
- Color contrast: foreground on background ≥ 4.5:1 (verified in both modes)
- Keyboard: Tab → all interactive elements, Enter/Space → activate

---

## 12. What NOT to do

- No gradients (background or text)
- No background images or patterns
- No colored surfaces — everything is neutral, only accent for actions
- No font sizes above `text-lg`
- No `font-bold`
- No box shadows in dark mode
- No emojis as icons — Lucide only
- No `rounded-full` on cards or inputs
- No raw hex or hsl colors — oklch tokens only
- No `tailwind.config.ts` — Tailwind v4 is CSS-first