import { useReducer } from "react";
import reducer from "../Reducer/Reducer";
import type { Todo } from "../../App"  

export default function OnCompleteTodo(id: Todo["id"]) {
    const [ , dispatch] = useReducer(reducer, [])
    return dispatch({
      type: "COMPLETE_TODO",
      payload: {id: id}
    })
  };