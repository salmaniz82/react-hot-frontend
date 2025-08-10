// useTodosRedux.js
import { useDispatch, useSelector } from "react-redux";
import { bindActionCreators } from "@reduxjs/toolkit";
import * as todosActions from "../../store/Redux/todosSlice.js";

export default function useTodosRedux() {
  const dispatch = useDispatch();

  const { default: _reducer, ...sanitizedActions } = todosActions;

  const todoActions = bindActionCreators(sanitizedActions, dispatch);

  // Select todos state
  const Todos = useSelector((state) => state.todos);

  return { Todos, todoActions };
}
