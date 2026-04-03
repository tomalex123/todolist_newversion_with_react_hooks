import { VscClearAll } from "react-icons/vsc";
import { type Todo } from "../../App";

type PropType = {
  todos: Todo[];
  onDeleteAllCompletedTodos: () => void
  onSelectAllTodos: () => void
  onSelectActiveTodos: () => void
  onSelectCompletedTodos: () => void
} 

export default function TodoFooter({ todos, onDeleteAllCompletedTodos, onSelectAllTodos, onSelectActiveTodos, onSelectCompletedTodos }: PropType) {
  const completedCount = todos.filter(todo => todo.isCompleted).length;
  return (    
    <div className="flex justify-between items-center mt-4">
        <span>{completedCount}/{todos.length}</span>
        <div className="space-x-2">
            <button 
            className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:bg-blue-500 hover:text-red-500" onClick={onSelectAllTodos}>
              All
            </button>
            <button className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:bg-blue-500 hover:text-red-500" onClick={onSelectActiveTodos}>
              Active
            </button>
            <button className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:bg-blue-500 hover:text-red-500" onClick={onSelectCompletedTodos}>
              Completed
            </button>
        </div>
        <button className="px-2 py-2 bg-gray-200 rounded cursor-pointer hover:bg-blue-500 hover:text-red-500" onClick={onDeleteAllCompletedTodos}>
          <VscClearAll />
        </button>        
    </div>
  )
}