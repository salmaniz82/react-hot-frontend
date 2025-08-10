/* REDUX STORE IS COLLECTION OF SLICES
ENCAPSULATED TO MANAGER THEIR OWN STATE AND ACTIONS
YOU CREATE SLICES AND CONFIGURE STORE OR 
CONFIGURE STORE AND KEEP ADDING SLICES AS NEEDED
*/

// CONFIGURE STORE
import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todosSlice.js";

const store = configureStore({
  reducer: {
    /* storename : storereducer */
    todos: todosReducer,
  },
});

export { store }; // THIS WILL BE USED WITH PROVIDER AND ADDING A STORE VALUE and never used again

/*
LIKE THIS
import { Provider } from "react-redux";
import { store } from "./store/Redux/store.js";
*/

/* stroe reducer */
import { createSlice } from "@reduxjs/toolkit";
const todosSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    action1: () => {},
    action2: () => {},
  },
});

export const { setTodos, addTodo, removeTodo, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer; /* this is used inside main store when configuring main store 
telling keyname for the store the the reducer it will have */

/* usage */

/*  */
import { useSelector, useDispatch } from "react-redux";
/* importing required actions  */
import { addTodo, removeTodo, toggleTodo } from "./store/Redux/todosSlice.js";

function componentName() {
  const dispatch = useDispatch();

  const Todos = useSelector((state) => state.todos); // must match store key
}
