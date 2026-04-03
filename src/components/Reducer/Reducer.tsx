import { v4 } from "uuid";
import type { Todo } from "../../App"

type Action = {
  type: "ADD_TODO" | "DELETE_TODO" | "COMPLETE_TODO" | "DELETE_ALL_COMPLETED_TODOS" | "SELECT_ALL_TODOS" | "SELECT_ACTIVE_TODOS" | "SELECT_COMPLETED_TODOS",
  payload: Todo
}
export default function reducer (todos: Todo[], action: Action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...todos,
        {
          id: v4(),
          name: action.payload.name,
          isCompleted: false
        }
      ]
    case "DELETE_TODO":
      return todos.filter(todo => todo.id !== action.payload?.id)
    case "DELETE_ALL_COMPLETED_TODOS":
      return todos.filter(todo => !todo.isCompleted)  
    case "COMPLETE_TODO":
      return todos.map(todo => todo.id === action.payload?.id ? ({...todo, isCompleted: !todo.isCompleted}) : todo)
      // COMPLETE_TODO, it toggles the completion status of a todo item. When the checkbox is clicked,
      // it calls onCompleteTodo with the id of the todo item, which updates the state in the parent component to mark the item as completed or not completed.
    case "SELECT_ALL_TODOS":
      return todos.map(todo => ({...todo, isCompleted: true}))
    case "SELECT_ACTIVE_TODOS":
   // Возвращаем ТОЛЬКО активные задачи (isCompleted = false)
    return todos.filter(todo => !todo.isCompleted);
    case "SELECT_COMPLETED_TODOS":
  // Возвращаем ТОЛЬКО выполненные задачи (isCompleted = true)
  return todos.filter(todo => todo.isCompleted);
    default:
      return todos
  }
} 