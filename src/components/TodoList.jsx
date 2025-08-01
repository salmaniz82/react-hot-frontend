import { useOptimistic, useEffect, startTransition } from "react";

const TodoList = ({
  todos,
  addTodo,
  deleteTodo,
  toggleTodo,
  todoDispatcher,
}) => {
  const [optimisticTodos, updateOptimisticTodos] = useOptimistic(
    todos,
    (state, action) => {
      const { type, payload } = action;

      switch (type) {
        case "add":
          return [...state, { ...payload }];

        case "delete":
          return state.filter((todo) => todo._id !== payload.id);

        case "update":
          return state.map((todo) =>
            todo._id === action.payload.id
              ? { ...todo, status: payload.status }
              : todo
          );

        default:
          return state;
      }
    }
  );

  useEffect(() => {
    if (todoDispatcher == "") return;

    optimisticAddHandler(todoDispatcher);
  }, [todoDispatcher]);

  const optimisticAddHandler = async (todoTitle) => {
    if (!todoTitle) return; // simple guard

    const tempId = crypto.randomUUID();

    const action = {
      type: "add",
      payload: { _id: crypto.randomUUID(), title: todoTitle, status: false },
    };

    startTransition(async () => {
      updateOptimisticTodos(action);
      await addTodo(todoTitle, tempId);
    });
  };

  const optimisticDeleteHandler = async (id) => {
    const action = { type: "delete", payload: { id: id } };

    startTransition(async () => {
      updateOptimisticTodos(action);
      await deleteTodo(id);
    });
  };

  const optimisticToggleHandler = (id, status) => {
    const action = { type: "update", payload: { id: id, status: !status } };

    try {
      startTransition(async () => {
        updateOptimisticTodos(action);
        await toggleTodo(id, status);
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ul className="list-inline todo-list">
      {optimisticTodos.length > 0 ? (
        optimisticTodos.map((todo) => {
          return (
            <li key={todo._id}>
              <div className="todo-item">
                <div className="todoToggle">
                  <label htmlFor={`t-status-${todo._id}`}>
                    <input
                      checked={todo.status}
                      type="checkbox"
                      name={`t-status-${todo._id}`}
                      id={`t-status-${todo._id}`}
                      value={todo.status}
                      onChange={() =>
                        optimisticToggleHandler(todo._id, todo.status)
                      }
                    />
                    <div className="todoStatus">
                      {todo.status ? (
                        <span className="done">Completed</span>
                      ) : (
                        <span className="pending">Pending </span>
                      )}
                    </div>
                  </label>
                </div>
                <div className="todoDetail">{todo.title}</div>

                <div>
                  <div
                    onClick={() => optimisticDeleteHandler(todo._id)}
                    className="todo-del-btn"
                  >
                    ❌
                  </div>
                </div>
              </div>
            </li>
          );
        })
      ) : (
        <div>PLEASE ADD TODO</div>
      )}
    </ul>
  );
};

export default TodoList;
