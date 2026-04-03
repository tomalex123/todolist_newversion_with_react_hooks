import type { Todo } from "../../App"  
 
 export default function OnAddTodo ( todoName: Todo["name"]) {
    return { 
      type: "ADD_TODO", 
      payload: {name: todoName}
    }
  };

