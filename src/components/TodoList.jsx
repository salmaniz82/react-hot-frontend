import TodoItem from "./TodoItem.jsx";

const TodoList = ({ todos, toggleHandler, deleteHandler }) => {
  return (
    <ul className="list-inline todo-list">
      {todos.length > 0 ? (
        todos.map((todo) => {
          return (
            <TodoItem
              key={todo._id}
              todo={todo}
              toggleHandler={toggleHandler}
              deleteHandler={deleteHandler}
            />
          );
        })
      ) : (
        <div>PLEASE ADD TODO</div>
      )}
    </ul>
  );
};

export default TodoList;
