import { usePermissions } from "../context/usePermissions";

const TodoItem = ({ todo, toggleHandler, deleteHandler }) => {
  const { hasRole, isRole } = usePermissions();

  console.log("hasRole: user | admin", hasRole("user", "admin"));
  console.log("isRole user", isRole("user"));

  return (
    <li>
      <div className="todo-item">
        <div className="todoToggle">
          <label htmlFor={`t-status-${todo._id}`}>
            <input
              checked={todo.status}
              type="checkbox"
              name={`t-status-${todo._id}`}
              id={`t-status-${todo._id}`}
              value={todo.status}
              onChange={() => toggleHandler(todo._id, todo.status)}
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
          {isRole("admin") ? (
            <div
              onClick={() => deleteHandler(todo._id)}
              className="todo-del-btn"
            >
              ❌
            </div>
          ) : (
            <span className="text-muted">ADMIN ONLY</span>
          )}
        </div>
      </div>
    </li>
  );
};

export default TodoItem;
