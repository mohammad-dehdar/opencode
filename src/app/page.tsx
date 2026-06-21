import { Container } from '@/components/shared/Container'
import { TodoForm } from '@/features/todos/components/TodoForm'
import { TodoList } from '@/features/todos/components/TodoList'

export default function Home() {
  return (
    <main className="py-8 space-y-6">
      <Container>
        <TodoForm />
        <TodoList />
      </Container>
    </main>
  )
}
