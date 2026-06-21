import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-sm px-4 h-12 flex items-center justify-between">
      <h1 className="text-lg font-semibold tracking-tight">Todos</h1>
      <ThemeToggle />
    </header>
  )
}
