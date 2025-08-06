import { useState, useEffect } from "react";
import useAxiosPrivate from "../../axios/axiosPrivate.js";
import { toast } from "react-toastify";
import axios from "axios";
import useAuth from "../useAuth.js";

function useTodos() {
  const axiosInstance = useAxiosPrivate();
  const [todos, setTodos] = useState([]);

  const { auth } = useAuth();

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const todoRequest = await axiosInstance.get("/todos");
        const todoResult = todoRequest.data;
        setTodos(todoResult.data);
      } catch (error) {
        console.log("error", error.message);
        toast.error(error.message);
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
      toast.success(response?.data?.message || "updated");
    } catch (error) {
      console.error("Error updating status:", error.message);
      toast.error(error.message);
    }
  }

  async function deleteTodo(todoId) {
    try {
      const response = await axiosInstance.delete(`todos/${todoId}`);
      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== todoId));
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const toastMessage =
          error.response?.data?.message ?? "failed to delete";
        toast.error(toastMessage);
      }

      console.log(error);
    }
  }

  async function addTodo(todoTitle, tempId) {
    try {
      const response = await axiosInstance.post(`/todos`, {
        title: `${todoTitle} - ${auth.user.email}`,
      });
      const newTodo = response?.data?.data;
      setTodos((prevTodos) => [...prevTodos, newTodo]);
    } catch (error) {
      setTodos((prev) => prev.filter((todo) => todo._id !== tempId));
      toast.error(error.message);
    }
  }
  return { todos, addTodo, deleteTodo, toggleTodo };
}
export default useTodos;
