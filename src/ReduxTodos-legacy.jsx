import { useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setTodos,
  addTodo,
  removeTodo,
  toggleTodo,
} from "./store/Redux/todosSlice.js";

const ReduxTodos = () => {
  const formRef = useRef();

  const dispatch = useDispatch();
  const Todos = useSelector((state) => state.todos);

  useEffect(() => {
    const initialTodos = [
      { id: "1", title: "Dynamic Todo", status: false },
      { id: "2", title: "Another One", status: true },
    ];
    dispatch(setTodos(initialTodos));
  }, [dispatch]);

  function todoDeleteHandler(todoId) {
    const deleteArg = { id: todoId };
    dispatch(removeTodo(deleteArg));
  }

  function todoAddHandler(formData) {
    const title = formData.get("new-todo");

    const addTodoArgs = {
      id: crypto.randomUUID(),
      title: title,
      status: false,
    };

    dispatch(addTodo(addTodoArgs));
  }

  function todoToggleHandler(todoId, todoStatus) {
    const toggleArgs = {
      id: todoId,
      status: !todoStatus,
    };

    dispatch(toggleTodo(toggleArgs));
  }

  return (
    <div>
      <h1>TODO USING REDUX</h1>
      <form action={todoAddHandler} ref={formRef}>
        <input type="text" name="new-todo" placeholder="Enter New Todo" />
        <button type="submit">ADD</button>
      </form>

      <div className="">
        <ul className="todo-list">
          {Todos?.length > 0 &&
            Todos.map((todo) => (
              <li key={todo.id}>
                <input
                  type="checkbox"
                  name="todo-status"
                  checked={todo.status}
                  onChange={(e) => todoToggleHandler(todo.id, todo.status)}
                />
                {todo.title} |{todo.status ? "true" : "false"}
                <button onClick={(e) => todoDeleteHandler(todo.id)}>
                  DELETE
                </button>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default ReduxTodos;
