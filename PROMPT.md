# Todo App — Build Prompt for OpenCode

Read AGENTS.md before starting. Follow phases in order. No skipping.

---

## Phase 1 — Project Setup

Run this command to create the project:

```bash
npx create-next-app@latest todo-app \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-npm
```

Then inside `todo-app/`:

```bash
npm install zustand zod clsx tailwind-merge class-variance-authority lucide-react
npm install -D prettier prettier-plugin-tailwindcss
npx shadcn@latest init
```

When shadcn asks:
- Style: **New York**
- Base color: **Zinc**
- CSS variables: **Yes**

Add to `prettier.config.js`:
```js
module.exports = {
  plugins: ['prettier-plugin-tailwindcss'],
  singleQuote: true,
  semi: false,
};
```

✅ Checkpoint: `npm run build` passes.

---

## Phase 2 — Folder Structure

Create all empty folders and placeholder `index.ts` files:

```
src/components/ui/
src/components/shared/
src/features/todos/components/
src/features/todos/store/
src/features/todos/types/
src/features/todos/index.ts
src/lib/utils.ts
```

In `src/lib/utils.ts`:
```ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

✅ Checkpoint: `npm run lint` passes.

---

## Phase 3 — Types & Store

**`src/features/todos/types/index.ts`**
```ts
export type TodoId = string

export interface Todo {
  id: TodoId
  text: string
  completed: boolean
  createdAt: number
}
```

**`src/features/todos/store/todoStore.ts`**
- Zustand store with persist middleware (localStorage key: `"todos"`)
- State: `todos: Todo[]`
- Actions: `addTodo(text: string)`, `removeTodo(id: TodoId)`, `toggleTodo(id: TodoId)`
- Use `crypto.randomUUID()` for IDs

**`src/features/todos/store/selectors.ts`**
```ts
export const selectTodos = (state: TodoStore) => state.todos
export const selectCompletedCount = (state: TodoStore) =>
  state.todos.filter((t) => t.completed).length
```

Export everything through `src/features/todos/index.ts`.

✅ Checkpoint: `npm run build` passes.

---

## Phase 4 — UI Components

Install these shadcn components:
```bash
npx shadcn@latest add button input card checkbox badge
```

Then create wrapped versions in `src/components/ui/`:

- `button.tsx` — wrap shadcn Button with CVA variants (default, destructive, ghost sizes: sm, md, lg)
- `input.tsx` — wrap shadcn Input with forwardRef + error state variant
- `card.tsx` — wrap shadcn Card/CardContent with forwardRef
- `checkbox.tsx` — wrap shadcn Checkbox with forwardRef + accessible label support

Each must: use `forwardRef`, CVA, `cn()`, no `any`.

✅ Checkpoint: `npm run build` && `npm run lint` pass.

---

## Phase 5 — Shared Components

Create in `src/components/shared/`:

**`Header.tsx`** — App title "Todos", ThemeToggle on the right. Sticky top, subtle border-bottom.

**`ThemeToggle.tsx`** — Icon button (Sun/Moon from lucide-react) that toggles `dark` class on `<html>`. Persist preference to localStorage key `"theme"`.

**`EmptyState.tsx`** — Centered message when todo list is empty. Props: `message: string`.

**`Container.tsx`** — `max-w-2xl mx-auto px-4` wrapper.

✅ Checkpoint: `npm run build` passes.

---

## Phase 6 — Todo Feature Components

Create in `src/features/todos/components/`:

**`TodoForm.tsx`**
- Controlled input + submit button
- Validate with Zod: text must be 1–200 chars, trimmed
- On submit: call `addTodo`, clear input
- Show inline error if validation fails

**`TodoItem.tsx`**
- Props: `todo: Todo`
- Checkbox toggles completion (strikethrough text when done)
- Trash icon button calls `removeTodo`
- Smooth opacity transition on completion

**`TodoList.tsx`**
- Maps `todos` from store
- Shows `<EmptyState message="No todos yet. Add one above!" />` when empty
- Renders `<TodoItem>` for each todo

✅ Checkpoint: `npm run build` && `npm run lint` pass.

---

## Phase 7 — App Pages

**`src/app/globals.css`** — Keep Tailwind directives. Add smooth scroll and font-sans base.

**`src/app/layout.tsx`**
- Server component
- Metadata: `title: "Todo App"`, `description: "Simple todo app"`
- Apply `dark` class support (read from cookie or default light)
- Render `<Header />` and `{children}`

**`src/app/page.tsx`**
- Server component (no `"use client"`)
- Render `<Container>` wrapping `<TodoForm />` and `<TodoList />`

✅ Final checkpoint:
- `npm run dev` — no errors
- `npm run build` — passes
- `npm run lint` — zero errors
- Add a todo → survives page reload
- Dark mode toggle → survives page reload
- Tab through all controls — all focusable