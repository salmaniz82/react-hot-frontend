const TodoList = ({
  optimisticTodos,
  optimisticDeleteHandler,
  optimisticToggleHandler,
}) => {
  return (
    <ul className="list-inline todo-list">
      {optimisticTodos.length > 0 ? (
        optimisticTodos.map((todo) => {
          return (
            <li key={todo._id}>
              <div className="todo-item">
                <div className="todoToggle">
                  <label htmlFor={`t-status-${todo._id}`}>
                    <input
                      checked={todo.status}
                      type="checkbox"
                      name={`t-status-${todo._id}`}
                      id={`t-status-${todo._id}`}
                      value={todo.status}
                      onChange={() =>
                        optimisticToggleHandler(todo._id, todo.status)
                      }
                    />
                    <div className="todoStatus">
                      {todo.status ? (
                        <span className="done">Completed</span>
                      ) : (
                        <span className="pending">Pending </span>
                      )}
                    </div>
                  </label>
                </div>
                <div className="todoDetail">{todo.title}</div>

                <div>
                  <div
                    onClick={() => optimisticDeleteHandler(todo._id)}
                    className="todo-del-btn"
                  >
                    ❌
                  </div>
                </div>
              </div>
            </li>
          );
        })
      ) : (
        <div>PLEASE ADD TODO</div>
      )}
    </ul>
  );
};

export default TodoList;
