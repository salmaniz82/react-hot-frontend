import { useRef, useEffect, useCallback } from "react";
import { useTodosRedux } from "./hooks/todos/useTodosRedux.js";

const ReduxTodos = () => {
  const formRef = useRef();
  const [Todos, { addTodo, removeTodo, toggleTodo, setTodos }] =
    useTodosRedux();

  const doSomething = useCallback(() => {
    console.log("this will do something");
  }, []);

  doSomething();

  useEffect(() => {
    const initialTodos = [
      { id: "1", title: "Dynamic Todo", status: false },
      { id: "2", title: "Another One", status: true },
    ];
    setTodos(initialTodos);
  }, []);

  function todoDeleteHandler(todoId) {
    removeTodo({ id: todoId });
  }

  function todoAddHandler(formData) {
    const title = formData.get("new-todo");
    addTodo({
      id: crypto.randomUUID(),
      title: title,
      status: false,
    });
  }

  function todoToggleHandler(todoId, todoStatus) {
    toggleTodo({
      id: todoId,
      status: !todoStatus,
    });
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
