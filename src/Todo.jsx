import useOptimisticTodos from "./hooks/todos/useOptimisticTodos.js";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";

export default function Todo() {
  const { optimisticTodos, addHandler, deleteHandler, toggleHandler } =
    useOptimisticTodos();

  return (
    <>
      <h1>TODOS - flexible with hooks refactored</h1>
      <TodoForm todoAddHandler={addHandler} />
      <TodoList
        todos={optimisticTodos}
        toggleHandler={toggleHandler}
        deleteHandler={deleteHandler}
      />
    </>
  );
}
