import { useReducer, useRef } from "react";

const reducer = function (state, action) {
  const { type, payload } = action;

  switch (type) {
    case "ADD_TODO":
      return [...state, { ...payload }];
    case "DELETE_TODO":
      return state.filter((todo) => todo.id != payload.id);
    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === payload.id ? { ...todo, status: payload.status } : todo
      );
    default:
      return state;
  }
};

const Todoreducer = () => {
  const formRef = useRef();
  const todoInitialData = [
    {
      id: crypto.randomUUID(),
      title: "something to work for",
      status: false,
    },
  ];

  const [Todos, updateTodos] = useReducer(reducer, todoInitialData);

  function todoDeleteHandler(todoId) {
    const deleteArg = { type: "DELETE_TODO", payload: { id: todoId } };
    updateTodos(deleteArg);
  }

  function todoAddHandler(formData) {
    const title = formData.get("new-todo");

    const addTodoArgs = {
      type: "ADD_TODO",
      payload: { id: crypto.randomUUID(), title: title, status: false },
    };
    updateTodos(addTodoArgs);
  }

  function todoToggleHandler(todoId, todoStatus) {
    const toggleArgs = {
      type: "TOGGLE_TODO",
      payload: { id: todoId, status: !todoStatus },
    };

    updateTodos(toggleArgs);
  }

  return (
    <div>
      <h1>Todo static: using reducer</h1>

      <form action={todoAddHandler} ref={formRef}>
        <input type="text" name="new-todo" placeholder="Enter New Todo" />
        <button type="submit">ADD</button>
      </form>

      <div className="">
        <ul className="todo-list">
          {Todos.length > 0 &&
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

export default Todoreducer;
