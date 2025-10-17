"use client"

import { Button } from '@/components/ui/button'
import { useTodoList } from './todo-list-context'

export function TodoListItems() {
  const { state, actions } = useTodoList()

  if (state.todos.length === 0) {
    return (
      <p className="font-mono text-xs text-gray-400 text-center py-12 uppercase tracking-wider">
        No todos yet
      </p>
    )
  }

  return (
    <ul className="space-y-3">
      {state.todos.map(todo => (
        <li
          key={todo.id}
          className={`flex items-center gap-4 p-4 border border-gray-200 bg-white transition-all rounded-lg hover:border-gray-300 hover:shadow-sm ${
            todo.pending ? 'opacity-40' : ''
          }`}
        >
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => actions.toggleTodo(todo.id)}
            className="size-4 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 transition-all"
            disabled={todo.pending}
          />
          <span className={`flex-1 text-sm leading-[1.8] ${todo.completed ? 'line-through text-gray-400' : ''}`}>
            {todo.text}
          </span>
          {todo.pending && (
            <span className="font-mono text-xs text-gray-400 uppercase tracking-wider">
              Saving
            </span>
          )}
          {!todo.pending && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => actions.deleteTodo(todo.id)}
              className="text-gray-400 hover:text-gray-900"
            >
              Delete
            </Button>
          )}
        </li>
      ))}
    </ul>
  )
}
