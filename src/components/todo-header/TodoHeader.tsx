import React, { useState } from "react"
import { FaRegPlusSquare } from "react-icons/fa";

type PropType = {  
  onAddTodo: (name: string) => void;
}

export default function TodoHeader( {onAddTodo}: PropType) {
  const [todoName, setTodoName] = useState("")
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault() 
    if(todoName.trim() !== "") {
      console.log("New Todo:", todoName)
      onAddTodo(todoName)
      }   
      setTodoName("")
  }
  return (
    <div className="mb-6">
      <form action="" 
      className=" flex gap-2"
      onSubmit={handleSubmit}>
        <input  
        onChange={(e) => setTodoName(e.target.value.trimStart())}
        value={todoName}        
        type="text" 
        placeholder="Add a new todo..."
        className="p-2 border border-gray-300 rounded-md px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
        className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 hover:text-amber-400 transition-colors duration-300"
        type="submit"
        >
        <FaRegPlusSquare className="w-6 h-6"/>
        </button>
      </form>
    </div>
  )
}