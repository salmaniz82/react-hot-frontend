import { useOptimistic, startTransition } from "react";

const useOptimisticTodos = ({ todos, addTodo, deleteTodo, toggleTodo }) => {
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

  const optimisticAddHandler = async (todoTitle) => {
    console.log("opt add ran", todoTitle);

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

  return {
    optimisticTodos,
    optimisticAddHandler,
    optimisticDeleteHandler,
    optimisticToggleHandler,
  };
};

export default useOptimisticTodos;
