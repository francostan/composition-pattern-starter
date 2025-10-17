"use server"

import { revalidateTag } from 'next/cache'
import { addTodo, toggleTodo, deleteTodo } from '@/lib/db/todos'

export async function addTodoAction(formData: FormData) {
  console.log('⚡ [SERVER ACTION] addTodoAction called')
  const text = formData.get('text') as string

  if (!text || text.trim().length === 0) {
    return { success: false, error: 'Todo text is required' }
  }

  const todo = await addTodo(text.trim())
  revalidateTag('todos')
  return { success: true, todo }
}

export async function toggleTodoAction(id: string) {
  console.log('⚡ [SERVER ACTION] toggleTodoAction called:', id)
  const todo = await toggleTodo(id)
  revalidateTag('todos')
  return { success: true, todo }
}

export async function deleteTodoAction(id: string) {
  console.log('⚡ [SERVER ACTION] deleteTodoAction called:', id)
  const result = await deleteTodo(id)
  revalidateTag('todos')
  return result
}
