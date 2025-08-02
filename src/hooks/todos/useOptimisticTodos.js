import { useOptimistic, startTransition } from "react";
import useTodos from "./useTodos.js";

const useOptimisticTodos = () => {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodos();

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

  const addHandler = async (todoTitle) => {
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

  const deleteHandler = async (id) => {
    const action = { type: "delete", payload: { id: id } };

    startTransition(async () => {
      updateOptimisticTodos(action);
      await deleteTodo(id);
    });
  };

  const toggleHandler = (id, status) => {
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
    addHandler,
    deleteHandler,
    toggleHandler,
  };
};

export default useOptimisticTodos;
