'use client'

import { useTodoStore } from '../store/todoStore'
import { selectTodos } from '../store/selectors'
import { TodoItem } from './TodoItem'
import { EmptyState } from '@/components/shared/EmptyState'

export function TodoList() {
  const todos = useTodoStore(selectTodos)

  if (todos.length === 0) {
    return <EmptyState message="No todos yet. Add one above!" />
  }

  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
