import { startTransition, useState, useEffect, useOptimistic } from "react";
import useAxiosPrivate from "./axios/axiosPrivate";

export default function Todo() {
  const axiosInstance = useAxiosPrivate();
  const [todos, setTodos] = useState([]);

  const [optimisticTodos, updateOptimisticTodos] = useOptimistic(
    todos,
    (state, action) => {
      switch (action.type) {
        case "add":
          return [...state, action.payload];
        case "delete":
          return state.filter((todo) => todo._id !== action.payload.id);
        case "update":
          return state.map((todo) =>
            todo._id === action.payload.id
              ? { ...todo, status: action.payload.status }
              : todo
          );
        default:
          return state;
      }
    }
  );

  // Fixed initial fetch
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await axiosInstance.get("/todos");
        setTodos(response.data.data);
      } catch (error) {
        console.error("Fetch error:", error.message);
      }
    };
    fetchTodos();
  }, [axiosInstance]);

  // Fixed update handler
  const todoUpdateHandlerLocal = (id, status) => {
    const newStatus = !status;

    startTransition(() => {
      updateOptimisticTodos({
        type: "update",
        payload: { id, status: newStatus },
      });

      todoStatusUpdateHandler(id, status).catch((error) => {
        updateOptimisticTodos({
          type: "update",
          payload: { id, status }, // Revert
        });
      });
    });
  };

  async function todoStatusUpdateHandler(todoId, todoStatus) {
    try {
      await axiosInstance.put(`/todos/${todoId}`, {
        status: !todoStatus,
      });

      setTodos((prev) =>
        prev.map((todo) =>
          todo._id === todoId ? { ...todo, status: !todoStatus } : todo
        )
      );
    } catch (error) {
      console.error("Update failed:", error);
      throw error;
    }
  }

  // Fixed delete handler
  const deleteHandlerLocal = (todoId) => {
    const todoToRestore = todos.find((t) => t._id === todoId);

    startTransition(() => {
      updateOptimisticTodos({
        type: "delete",
        payload: { id: todoId },
      });

      deleteTodo(todoId).catch(() => {
        updateOptimisticTodos({
          type: "add",
          payload: todoToRestore,
        });
      });
    });
  };

  async function deleteTodo(todoId) {
    try {
      await axiosInstance.delete(`todos/${todoId}`);
      setTodos((prev) => prev.filter((todo) => todo._id !== todoId));
    } catch (error) {
      console.error("Delete failed:", error);
      throw error;
    }
  }

  // Fixed add handler
  async function addTodoHandler(formData) {
    const todoTitle = formData.get("newTodo");
    if (!todoTitle) return;

    const tempId = crypto.randomUUID();

    startTransition(() => {
      updateOptimisticTodos({
        type: "add",
        payload: { _id: tempId, title: todoTitle, status: false },
      });

      todoPushToServer(todoTitle, tempId);
    });
  }

  async function todoPushToServer(todoTitle, tempId) {
    try {
      const response = await axiosInstance.post(`/todos`, {
        title: todoTitle,
      });
      const newTodo = response?.data?.data;

      // Replace temp ID with server ID
      setTodos((prev) =>
        prev.map((todo) => (todo._id === tempId ? newTodo : todo))
      );
    } catch (error) {
      // Remove on error
      setTodos((prev) => prev.filter((todo) => todo._id !== tempId));
      console.error("Add failed:", error);
    }
  }

  // ... (render remains the same)
}
