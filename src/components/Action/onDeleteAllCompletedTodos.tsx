import { useReducer } from "react";
import reducer from "../Reducer/Reducer";


export default function OnDeleteAllCompletedTodos() {
    const [ , dispatch] = useReducer(reducer, [])
    return dispatch({
      type: "DELETE_ALL_COMPLETED_TODOS",
      payload: {}
    })
  };