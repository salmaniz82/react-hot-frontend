const TodoForm = ({ onAddTodoTrigger }) => {
  const dispatchAddTodo = (formData) => {
    const newTodo = formData.get("newTodo");
    if (!newTodo) return;

    onAddTodoTrigger(newTodo);
  };

  return (
    <div>
      <form action={dispatchAddTodo}>
        <input type="text" name="newTodo" placeholder="add your todo here" />
        <button className="authButton todoBtn">ADD TODO</button>
      </form>
    </div>
  );
};

export default TodoForm;
