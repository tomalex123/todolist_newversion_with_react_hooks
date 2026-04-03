import TodoListItem from "./todo-list-item/TodoListItem";
import {type Todo } from "../../App";

type PropType = {
  todos: Todo[],
  onDeleteTodo: (id: Todo["id"]) => void,
  onCompleteTodo: (id: Todo["id"]) => void
}



export default function TodoList({todos, onDeleteTodo,onCompleteTodo } :PropType) {
  return (
    <div className="mb-6">
      <ul className="space-y-2">
        {
          todos.map((todo) => (
           <TodoListItem 
            key={todo.id} 
            todo={todo} 
            onDeleteTodo={() => onDeleteTodo(todo.id)}   
            onCompleteTodo={() => onCompleteTodo(todo.id)}         
           /> 
            ))
        }
      </ul>
    </div>
  )
}