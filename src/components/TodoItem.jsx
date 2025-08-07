import { usePermissions } from "../hooks/usePermissions.js";

const TodoItem = ({ todo, toggleHandler, deleteHandler }) => {
  const { hasRole, isRole, isOwner, loggedIN } = usePermissions();

  return (
    <li>
      <div className="todo-item">
        {!loggedIN() ? (
          <div className="todoStatus">
            <span className={`${todo.status ? "done" : "pending"}`}>
              {todo.status ? "completed" : "pending"}
            </span>
          </div>
        ) : (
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
        )}

        <div className="todoDetail">{todo.title}</div>

        <div>
          {isRole("admin") || isOwner(todo.createdBy) || true ? (
            <div
              onClick={() => deleteHandler(todo._id)}
              className="todo-del-btn"
            >
              ❌
            </div>
          ) : (
            <span className="text-muted">ACCESS DENIED</span>
          )}
        </div>
      </div>
    </li>
  );
};

export default TodoItem;
