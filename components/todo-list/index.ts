export { useTodoList } from './todo-list-context'
export { TodoListProvider } from './todo-list-provider'
export { TodoListInput } from './todo-list-input'
export { TodoListItems } from './todo-list-items'

import { TodoListProvider } from './todo-list-provider'
import { TodoListInput } from './todo-list-input'
import { TodoListItems } from './todo-list-items'

export const TodoList = {
  Provider: TodoListProvider,
  Input: TodoListInput,
  Items: TodoListItems
}
