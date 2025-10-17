interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}

let todosStore: Todo[] = [
  { id: '1', text: 'Learn composition pattern', completed: true, createdAt: new Date() },
  { id: '2', text: 'Build with LEGO blocks', completed: false, createdAt: new Date() }
]

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getTodos(): Promise<Todo[]> {
  await delay(300)
  console.log('📡 [DB] Fetched todos:', todosStore.length)
  return todosStore
}

export async function addTodo(text: string): Promise<Todo> {
  await delay(800)
  const todo: Todo = {
    id: `todo-${Date.now()}`,
    text,
    completed: false,
    createdAt: new Date()
  }
  todosStore.push(todo)
  console.log('➕ [DB] Added todo:', todo.id)
  return todo
}

export async function toggleTodo(id: string): Promise<Todo> {
  await delay(600)
  const todo = todosStore.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
    console.log('✅ [DB] Toggled todo:', id)
  }
  return todo!
}

export async function deleteTodo(id: string): Promise<{ success: boolean }> {
  await delay(400)
  todosStore = todosStore.filter(t => t.id !== id)
  console.log('🗑️ [DB] Deleted todo:', id)
  return { success: true }
}
