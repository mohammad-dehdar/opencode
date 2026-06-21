import { type TodoStore } from './todoStore'

export const selectTodos = (state: TodoStore) => state.todos
export const selectCompletedCount = (state: TodoStore) =>
  state.todos.filter((t) => t.completed).length
