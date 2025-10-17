"use client"

import { useState, useOptimistic, useEffect, startTransition, type ReactNode } from 'react'
import { TodoListContext } from './todo-list-context'
import { addTodoAction, toggleTodoAction, deleteTodoAction } from '@/lib/actions/todos'
import { logger } from '@/lib/educational-logger'

interface Todo {
  id: string
  text: string
  completed: boolean
  pending?: boolean
}

interface TodoListProviderProps {
  children: ReactNode
  initialTodos?: Todo[]
}

export function TodoListProvider({ children, initialTodos = [] }: TodoListProviderProps) {
  // Simple state initialization from server prop
  const [todos, setTodos] = useState<Todo[]>(initialTodos)

  // Optimistic state
  const [optimisticTodos, updateOptimistic] = useOptimistic(
    todos,
    (state, update: { type: 'add' | 'toggle' | 'delete', data: any }) => {
      switch (update.type) {
        case 'add':
          return [...state, { ...update.data, pending: true }]
        case 'toggle':
          return state.map(t =>
            t.id === update.data.id
              ? { ...t, completed: !t.completed, pending: true }
              : t
          )
        case 'delete':
          return state.filter(t => t.id !== update.data.id)
        default:
          return state
      }
    }
  )

  useEffect(() => {
    logger.clientBoundary('TodoList.Provider', 'Initialized')
    logger.patternInfo('TodoList', [
      'Provider → State with useOptimistic',
      'Input → Add new todo',
      'Items → List of todos',
      'Item → Individual todo with toggle/delete'
    ])
  }, [])

  const addTodo = async (text: string) => {
    const tempId = `temp-${Date.now()}`
    const tempTodo = {
      id: tempId,
      text,
      completed: false
    }

    logger.optimisticUpdate('TodoList', 'addTodo', tempTodo)
    startTransition(() => {
      updateOptimistic({ type: 'add', data: tempTodo })
    })

    const formData = new FormData()
    formData.append('text', text)
    const result = await addTodoAction(formData)

    if (result.success && result.todo) {
      // Update base state in transition to clear optimistic update
      startTransition(() => {
        setTodos(prev => [...prev, result.todo!])
      })
      logger.success('Todo added!', result.todo)
    }
  }

  const toggleTodo = async (id: string) => {
    logger.optimisticUpdate('TodoList', 'toggleTodo', { id })
    startTransition(() => {
      updateOptimistic({ type: 'toggle', data: { id } })
    })

    const result = await toggleTodoAction(id)
    if (result.success) {
      startTransition(() => {
        setTodos(prev => prev.map(t => t.id === id ? result.todo : t))
      })
    }
  }

  const deleteTodo = async (id: string) => {
    logger.optimisticUpdate('TodoList', 'deleteTodo', { id })
    startTransition(() => {
      updateOptimistic({ type: 'delete', data: { id } })
    })

    await deleteTodoAction(id)
    startTransition(() => {
      setTodos(prev => prev.filter(t => t.id !== id))
    })
  }

  const value = {
    state: { todos: optimisticTodos },
    actions: { addTodo, toggleTodo, deleteTodo },
    meta: {}
  }

  return (
    <TodoListContext.Provider value={value}>
      {children}
    </TodoListContext.Provider>
  )
}
