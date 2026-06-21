import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type Todo, type TodoId } from '../types'

export interface TodoStore {
  todos: Todo[]
  addTodo: (text: string) => void
  removeTodo: (id: TodoId) => void
  toggleTodo: (id: TodoId) => void
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (text) =>
        set((state) => ({
          todos: [
            ...state.todos,
            {
              id: crypto.randomUUID(),
              text,
              completed: false,
              createdAt: Date.now(),
            },
          ],
        })),
      removeTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        })),
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t,
          ),
        })),
    }),
    { name: 'todos' },
  ),
)
