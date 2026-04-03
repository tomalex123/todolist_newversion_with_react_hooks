import { useReducer } from "react";
import TodoHeader from "./components/todo-header/TodoHeader";
import TodoList from "./components/todo-list/TodoList";
import TodoFooter from"./components/todo-footer/TodoFooter";
import reducer from "./components/Reducer/Reducer";
import OnAddTodo from "./components/Action/onAddTodo";
import OnDeleteTodo from "./components/Action/onDeleteTodo";
import OnDeleteAllCompletedTodos from "./components/Action/onDeleteAllCompletedTodos";
import OnCompleteTodo from "./components/Action/onCompleteTodo";




export type Todo = {
  id?: string | undefined;
  name?: string;
  isCompleted?: boolean;
}  

export default  function App() {  
  const [todos, dispatch] = useReducer(reducer, []) 


  const onSelectAllTodos = () => {
    return dispatch({
      type: "SELECT_ALL_TODOS",
      payload: {}
    })
  };

  const onSelectActiveTodos = () => {
    return dispatch({
      type: "SELECT_ACTIVE_TODOS",
      payload: {}
    })
  };

  const onSelectCompletedTodos = () => {
    return dispatch({
      type: "SELECT_COMPLETED_TODOS",
      payload: {}
    })
  };

  return (
    <div className="max-w-lg mx-auto p-4">
      <TodoHeader
      onAddTodo={(todoName) => dispatch(OnAddTodo(todoName))}// error         
      />
      <TodoList 
      todos={todos}
      onDeleteTodo={(id) => dispatch(OnDeleteTodo(id))} // error
      onCompleteTodo={(id) => dispatch(OnCompleteTodo(id))} // error
       />
      <TodoFooter
       todos={todos}
       onDeleteAllCompletedTodos={OnDeleteAllCompletedTodos}
       onSelectAllTodos={onSelectAllTodos}
       onSelectActiveTodos={onSelectActiveTodos}
       onSelectCompletedTodos={onSelectCompletedTodos}
       />
    </div>
  )

 }


 // if (action.type === "ADD_TODO") {
  //   return [
  //     ...todos,
  //      {
  //       id: v4(),
  //       name: action.payload.name,
  //       isCompleted: false
  //      }
  //     ]
  // } 
  // else if (action.type === "DELETE_TODO") {
  //   return todos.filter(todo => todo.id !== action.payload?.id)
  // }
  //  else if (action.type === "COMPLETE_TODO") {
  //   return todos.map(todo => todo.id === action.payload?.id ? ({...todo, isCompleted: !todo.isCompleted}) : todo)
  //   // COMPLETE_TODO, it toggles the completion status of a todo item. When the checkbox is clicked,
  //   // it calls onCompleteTodo with the id of the todo item, which updates the state in the parent component to mark the item as completed or not completed.
  //   }
  // }
