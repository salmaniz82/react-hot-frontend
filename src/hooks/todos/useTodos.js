import { useState, useEffect } from "react";
import useAxiosPrivate from "../../axios/axiosPrivate.js";

console.log("hello from useTodos");

function useTodos() {
  const axiosInstance = useAxiosPrivate();
  const [todos, setTodos] = useState([]);

  /* fetch initial todos*/
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const todoRequest = await axiosInstance.get("/todos");
        const todoResult = todoRequest.data;

        console.log("todoResult", todoResult);

        setTodos(todoResult.data);
      } catch (error) {
        console.log("error", error.message);
      }
    };

    fetchTodos();
  }, [axiosInstance]);

  async function toggleTodo(todoId, todoStatus) {
    const updatedStatus = !todoStatus;

    try {
      const response = await axiosInstance.put(`/todos/${todoId}`, {
        status: updatedStatus,
      });
      const confirmedTodo = response?.data?.data;

      setTodos((prevTodo) =>
        prevTodo.map((todo) =>
          todo._id === todoId ? { ...todo, status: confirmedTodo.status } : todo
        )
      );
    } catch (error) {
      console.error("Error updating status:", error.message);
    }
  }

  async function deleteTodo(todoId) {
    try {
      const response = await axiosInstance.delete(`todos/${todoId}`);
      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== todoId));
    } catch (error) {
      console.log(error.message);
    }
  }

  async function addTodo(todoTitle, tempId) {
    try {
      const response = await axiosInstance.post(`/todos`, {
        title: todoTitle,
      });
      const newTodo = response?.data?.data;
      setTodos((prevTodos) => [...prevTodos, newTodo]);
    } catch (error) {
      setTodos((prev) => prev.filter((todo) => todo._id !== tempId));
    }
  }

  console.log("todos before return", todos);

  return { todos, addTodo, deleteTodo, toggleTodo };
}

export default useTodos;
