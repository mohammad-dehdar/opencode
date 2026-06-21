import { ListTodo } from 'lucide-react'

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="py-16 flex flex-col items-center gap-3 text-center">
      <ListTodo className="size-8 text-foreground-muted" />
      <p className="text-sm text-foreground-muted">{message}</p>
    </div>
  )
}
