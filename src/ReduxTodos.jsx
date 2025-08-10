import { useRef, useEffect } from "react";
import useTodosRedux from "./hooks/todos/useTodosRedux";

const ReduxTodos = () => {
  const formRef = useRef();

  const { Todos, todoActions } = useTodosRedux();
  const { setTodos, addTodo, removeTodo, toggleTodo } = todoActions;

  useEffect(() => {
    const initialTodos = [
      { id: "1", title: "Dynamic Todo", status: false },
      { id: "2", title: "Another One", status: true },
    ];
    setTodos(initialTodos);
  }, []);

  function todoDeleteHandler(todoId) {
    const deleteArg = { id: todoId };
    removeTodo(deleteArg);
  }

  function todoAddHandler(formData) {
    const title = formData.get("new-todo");

    const addTodoArgs = {
      id: crypto.randomUUID(),
      title: title,
      status: false,
    };

    addTodo(addTodoArgs);
  }

  function todoToggleHandler(todoId, todoStatus) {
    const toggleArgs = {
      id: todoId,
      status: !todoStatus,
    };

    toggleTodo(toggleArgs);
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
