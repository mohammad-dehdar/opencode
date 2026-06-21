'use client'

import { useState } from 'react'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { useTodoStore } from '../store/todoStore'

const todoSchema = z.object({
  text: z.string().trim().min(1, 'Todo text is required').max(200, 'Max 200 characters'),
})

export function TodoForm() {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const addTodo = useTodoStore((s) => s.addTodo)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = todoSchema.safeParse({ text: value })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }
    addTodo(result.data.text)
    setValue('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
          if (error) setError('')
        }}
        placeholder="What needs to be done?"
        error={!!error}
        aria-label="New todo text"
      />
      <Button type="submit" size="md">
        <Plus className="size-4" />
        Add
      </Button>
      {error && (
        <p className="text-xs text-danger mt-1">{error}</p>
      )}
    </form>
  )
}
