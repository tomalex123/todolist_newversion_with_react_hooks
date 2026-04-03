import { FaRegTrashAlt } from "react-icons/fa";
import {type Todo} from "../../../App"

type PropType = {  
  todo: Todo,
  onDeleteTodo: (id:Todo["id"]) => void; 
  onCompleteTodo: (id:Todo["id"]) => void; 
}

export default function TodoListItem({ todo, onDeleteTodo, onCompleteTodo }:PropType) {
  const handleDelete = (id:Todo["id"]) => {
    if (id) {
      onDeleteTodo(id);
    }
  };
  // const handleDelete = (id:Todo["id"]) => onDeleteTodo(id);
  // handleDelete, it deletes a todo item. When the delete button is clicked, 
  // it calls onDeleteTodo with the id of the todo item, which updates the state in the parent component to remove the item from the list.

  const handleComplete = (id:Todo["id"]) => {
    if (id) {
      onCompleteTodo(id);
    }
  };
  // handleComplete,it toggles the completion status of a todo item. When the checkbox is clicked, 
  // it calls onCompleteTodo with the id of the todo item, which updates the state in the parent component to mark the item as completed or not completed. 
  return (
    <li className="flex justify-between items-center p-2 border border-gray-300 rounded-md">
      <label className="flex items-center cursor-pointer">
        <input 
        type="checkbox" 
        className="mr-2 cursor-pointer"
        onChange={() => handleComplete(todo.id)}
        checked={todo.isCompleted}
         />
        <span className="text-base font-medium">{todo.name}</span>
      </label>
      <button className="bg-red-500 text-white hover:bg-blue-700 hover:text-amber-500 px-4 py-2 rounded-md cursor-pointer" >
       <FaRegTrashAlt 
       className="w-6 h-6"
       onClick={() => handleDelete(todo.id)}
       />
      </button> 
    </li>   
  )
}