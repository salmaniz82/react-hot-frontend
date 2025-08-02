const TodoForm = ({ optimisticAddHandler }) => {
  const addNewTodoHandler = async (formData) => {
    const newTodo = formData.get("newTodo");

    optimisticAddHandler(newTodo);
  };

  return (
    <div>
      <form action={addNewTodoHandler}>
        <input type="text" name="newTodo" placeholder="add your todo here" />
        <button className="authButton todoBtn">ADD TODO</button>
      </form>
    </div>
  );
};

export default TodoForm;
