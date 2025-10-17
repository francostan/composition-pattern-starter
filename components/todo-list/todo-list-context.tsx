"use client"

import { createContext, useContext } from 'react'

interface Todo {
  id: string
  text: string
  completed: boolean
  pending?: boolean
}

interface TodoListState {
  todos: Todo[]
}

interface TodoListActions {
  addTodo: (text: string) => Promise<void>
  toggleTodo: (id: string) => Promise<void>
  deleteTodo: (id: string) => Promise<void>
}

interface TodoListContextValue {
  state: TodoListState
  actions: TodoListActions
  meta: {}
}

export const TodoListContext = createContext<TodoListContextValue | undefined>(undefined)

export function useTodoList() {
  const context = useContext(TodoListContext)
  if (!context) {
    throw new Error('TodoList.* must be within TodoList.Provider')
  }
  return context
}
