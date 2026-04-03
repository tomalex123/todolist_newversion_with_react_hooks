import type { Todo } from "../../App"  

export default function OnDeleteTodo(id: Todo["id"]) {
    return {
      type: "DELETE_TODO",
      payload: {id: id}
    }
  };