import useAuth from "../hooks/useAuth";

const TodoForm = ({ todoAddHandler }) => {
  const { auth } = useAuth();

  const addNewTodoHandler = async (formData) => {
    const newTodo = formData.get("newTodo");
    todoAddHandler(newTodo);
  };

  const addTodoFormMarkup = (
    <form action={addNewTodoHandler}>
      <input type="text" name="newTodo" placeholder="add your todo here" />
      <button className="authButton todoBtn">ADD TODO</button>
    </form>
  );

  const markupGuest = (
    <>
      <h4>Login to add Todo</h4>
    </>
  );

  return (
    <div>{auth?.isLoggedIn === true ? addTodoFormMarkup : markupGuest}</div>
  );
};

export default TodoForm;
