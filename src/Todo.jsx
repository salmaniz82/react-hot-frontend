import {
  startTransition,
  useState,
  useOptimistic,
  useEffect,
  useRef,
} from "react";
import useAxiosPrivate from "./axios/axiosPrivate";
import TodoList from "./components/TodoList";

/*
import { DEV_API_URL } from "./utils.js";
*/

export default function Todo() {
  const axiosInstance = useAxiosPrivate();
  const formRef = useRef();
  const [todos, setTodos] = useState([]);
  const [optimisticTodos, updateOptimisticTodos] = useOptimistic(
    todos,
    (state, action) => {
      switch (action.type) {
        case "add":
          console.log("optimistic add in action");
          return [...state, { ...action.payload }];

        case "delete":
          console.log("optimistic delete in action");
          return state.filter((todo) => todo._id !== action.payload.id);

        case "update":
          console.log("update optimistic in action");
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

  const todoUpdateHandlerLocal = async (id, status) => {
    const action = { type: "update", payload: { id: id, status: !status } };

    try {
      startTransition(async () => {
        updateOptimisticTodos(action);
        await todoStatusUpdateHandler(id, status);
      });
    } catch (error) {
      console.log(error);
    }
  };

  async function todoStatusUpdateHandler(todoId, todoStatus) {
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

  const deleteHandlerLocal = async (todoId) => {
    console.log("delete todo ran");
    const id = todoId;

    const action = { type: "delete", payload: { id: id } };

    startTransition(async () => {
      updateOptimisticTodos(action);
      await deleteTodo(id);
    });
  };

  async function deleteTodo(todoId) {
    try {
      const response = await axiosInstance.delete(`todos/${todoId}`);

      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== todoId));
    } catch (error) {
      console.log(error.message);
    }
  }

  async function todoPushToServer(todoTitle, tempId) {
    console.log("tempid", tempId);

    try {
      const response = await axiosInstance.post(`/todos`, {
        title: todoTitle,
      });
      const newTodo = response?.data?.data;

      setTodos((prevTodos) => [...prevTodos, newTodo]);
    } catch (error) {
      console.log("some error has occured", error);
      setTodos((prev) => prev.filter((todo) => todo._id !== tempId));
    }
  }

  async function addTodoHandler(formData) {
    const todoTitle = formData.get("newTodo");

    formRef.current.reset();

    if (!todoTitle) return; // simple guard

    const tempId = crypto.randomUUID();

    const action = {
      type: "add",
      payload: { _id: crypto.randomUUID(), title: todoTitle, status: false },
    };

    startTransition(async () => {
      updateOptimisticTodos(action);
      await todoPushToServer(todoTitle, tempId);
    });
  }

  return (
    <>
      <h1>TODO: OPTIMISTIC</h1>
      <div>
        <form action={addTodoHandler} ref={formRef}>
          <input type="text" name="newTodo" placeholder="add your todo here" />
          <button>ADD TODO</button>
        </form>
      </div>

      <TodoList
        optimisticTodos={optimisticTodos}
        todoUpdateHandlerLocal={todoUpdateHandlerLocal}
        deleteHandlerLocal={deleteHandlerLocal}
      />
    </>
  );
}
