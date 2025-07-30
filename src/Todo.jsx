import { useState, useEffect } from "react";
import useAxiosPrivate from "./axios/axiosPrivate";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";

/*
import { DEV_API_URL } from "./utils.js";
*/

export default function Todo() {
  const axiosInstance = useAxiosPrivate();

  const [todos, setTodos] = useState([]);

  const [todoDispatcher, setTodoDispatcher] = useState("");

  /* fetch initial todos*/
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const todoRequest = await axiosInstance.get("/todos");
        const todoResult = todoRequest.data;
        setTodos(todoResult.data);
      } catch (error) {
        console.log("error", error.message);
      }
    };

    fetchTodos();
  }, []);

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
    console.log("tempid", tempId);

    try {
      const response = await axiosInstance.post(`/todos`, {
        title: todoTitle,
      });
      const newTodo = response?.data?.data;
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      setTodoDispatcher((prev) => "");
    } catch (error) {
      console.log("some error has occured", error);
      setTodos((prev) => prev.filter((todo) => todo._id !== tempId));
    }
  }

  const onAddTodoTrigger = (newTodo) => {
    console.log("ran add trigger", newTodo);
    setTodoDispatcher((prev) => newTodo);
  };

  return (
    <>
      <h1>TODO: OPTIMISTIC</h1>
      <TodoForm onAddTodoTrigger={onAddTodoTrigger} />
      <TodoList
        todos={todos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
        addTodo={addTodo}
        todoDispatcher={todoDispatcher}
      />
    </>
  );
}
