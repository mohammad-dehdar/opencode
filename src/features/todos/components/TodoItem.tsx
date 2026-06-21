'use client'

import { Trash2 } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { useTodoStore } from '../store/todoStore'
import { type Todo } from '../types'

export function TodoItem({ todo }: { todo: Todo }) {
  const toggleTodo = useTodoStore((s) => s.toggleTodo)
  const removeTodo = useTodoStore((s) => s.removeTodo)

  return (
    <div className="flex items-center gap-3 px-3 py-2.5 border-b border-border-subtle last:border-b-0 group hover:bg-surface-hover transition-colors duration-150">
      <Checkbox
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      <span
        className={`flex-1 text-sm transition-all duration-200 ${
          todo.completed ? 'text-foreground-muted line-through' : 'text-foreground'
        }`}
      >
        {todo.text}
      </span>
      <Button
        variant="ghost"
        size="sm"
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-150"
        aria-label={`Delete "${todo.text}"`}
        onClick={() => removeTodo(todo.id)}
      >
        <Trash2 className="size-4 text-danger" />
      </Button>
    </div>
  )
}
