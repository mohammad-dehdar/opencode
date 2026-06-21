# AGENTS.md — todo-app

Read this file + DESIGN.md fully before writing any code.

## Stack (fixed)

- Next.js latest — App Router
- TypeScript (`strict: true`)
- Tailwind CSS **v4** — CSS-first config via `@theme inline` in `globals.css`. NO `tailwind.config.ts`.
- shadcn/ui — new-york style, neutral base, CSS variables
- next-themes — class-based dark mode, default: dark
- Zustand + persist middleware
- Zod
- ESLint + Prettier + prettier-plugin-tailwindcss
- Package manager: **npm only**

## Design

All visual decisions (colors, typography, spacing, radius, shadows, animation)
are defined in DESIGN.md. Do not invent values — read DESIGN.md first.

## Folder structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css        # CSS variables from DESIGN.md live here
├── components/
│   ├── ui/                # wrapped shadcn ONLY
│   └── shared/            # Header, ThemeToggle, Container, EmptyState
├── features/
│   └── todos/
│       ├── components/    # TodoForm, TodoList, TodoItem
│       ├── store/         # Zustand store + selectors
│       ├── types/
│       └── index.ts
├── lib/
│   └── utils.ts           # cn() utility
└── styles/
```

## Hard rules

1. Never import raw shadcn inside `app/` or `features/`. Wrap in `components/ui/` first.
2. Every `components/ui/` component: `forwardRef` + CVA variants + `cn()` + typed (no `any`).
3. No inline styles. No raw hex colors — CSS variables + Tailwind tokens only.
4. No `console.log`, no unused imports, no `@ts-ignore`.
5. Named exports everywhere except `app/` route files.
6. No business logic inside JSX — extract to hooks or store actions.
7. Dark mode is the default (`defaultTheme="dark"` in next-themes). Never use `enableSystem`.

## State rules

- Single Zustand store at `features/todos/store/`.
- Actions: `addTodo`, `removeTodo`, `toggleTodo`.
- Persist todos to localStorage.
- Export selectors separately.

## Workflow

- Work phase by phase. Do not skip ahead.
- After each phase: `npm run build` && `npm run lint`. Fix all errors before continuing.
- Report only: what changed, files touched, build/lint result.
- No explanations unless asked.
- Ambiguous choice → make conventional decision, note it in one line.

## Definition of done

- `npm run dev` starts clean
- `npm run build` passes
- `npm run lint` zero errors
- Dark mode is default on first load
- Todos persist on page reload
- Dark/light toggle works and persists
- All interactive elements keyboard-accessible