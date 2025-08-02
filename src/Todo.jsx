import useOptimisticTodos from "./hooks/todos/useOptimisticTodos.js";
import useTodos from "./hooks/todos/useTodos.js";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";

export default function Todo() {
  // todo state and server calls
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodos();

  const {
    optimisticTodos,
    optimisticAddHandler,
    optimisticDeleteHandler,
    optimisticToggleHandler,
  } = useOptimisticTodos({ todos, addTodo, deleteTodo, toggleTodo });

  return (
    <>
      <h1>TODO: OPTIMISTIC with hooks refactored</h1>
      <TodoForm optimisticAddHandler={optimisticAddHandler} />
      <TodoList
        optimisticTodos={optimisticTodos}
        optimisticToggleHandler={optimisticToggleHandler}
        optimisticDeleteHandler={optimisticDeleteHandler}
      />
    </>
  );
}
