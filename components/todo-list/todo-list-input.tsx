"use client"

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { useTodoList } from './todo-list-context'

export function TodoListInput() {
  const { actions } = useTodoList()
  const [text, setText] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (text.trim() && !isAdding) {
      setIsAdding(true)
      try {
        await actions.addTodo(text.trim())
        setText('')
      } finally {
        setIsAdding(false)
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo..."
        className="flex-1"
        disabled={isAdding}
      />
      <Button type="submit" disabled={!text.trim() || isAdding} size="default">
        <Plus className="size-4" />
        Add
      </Button>
    </form>
  )
}
